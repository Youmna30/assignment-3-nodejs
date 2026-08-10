const express = require( 'express' );
const fs = require( 'fs/promises' );
const app = express();

app.use( express.json() );

app.post( "/user", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';

        const users = JSON.parse( data );
        const newUser = req.body;
        const existingUser = users.find( user => user.email === newUser.email );
        if ( existingUser ) {
            return res.status( 400 ).send( { "message": "Email already exists." } );
        }
        newUser.id = users.length + 1;
        users.push( newUser );
        await fs.writeFile( 'users.json', JSON.stringify( users ) );
        res.status( 201 ).send( { "message": "User added successfully." } );
    } catch ( error ) {
        console.log( error );

        res.status( 500 ).send( { "message": "Error adding user" } );
    }
} );
app.patch( "/user/:id", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';
        const users = JSON.parse( data );
        if ( !req.params.id || isNaN( req.params.id ) ) {
            return res.status( 400 ).send( { "message": "Invalid user ID." } );
        }
        const userId = parseInt( req.params.id );

        const userIndex = users.findIndex( user => user.id === userId );
        if ( userIndex === -1 ) {
            return res.status( 404 ).send( { "message": "User ID not found." } );
        }
        if ( req.body.email ) {
            const existingUser = users.find( user => user.email === req.body.email && user.id !== userId );
            if ( existingUser ) {
                return res.status( 400 ).send( { "message": "Email already exists." } );
            }
        }
        const keys = Object.keys( req.body );
        const updatedUser = { ...users[ userIndex ], ...req.body };
        users[ userIndex ] = updatedUser;
        await fs.writeFile( 'users.json', JSON.stringify( users ) );
        res.status( 200 ).send( { "message": `User ${ keys.join( ', ' ) } updated successfully.` } );
    } catch ( error ) {
        console.log( error );
        res.status( 500 ).send( { "message": "Error updating user" } );
    }
} );
app.delete( "/user{/:id}", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';
        const users = JSON.parse( data );

        if ( !req.params.id && !req.body?.id ) {
            return res.status( 400 ).send( { "message": "ID is required." } );
        }

        const userId = parseInt( req.params.id || req.body?.id );
        const userIndex = users.findIndex( user => user.id === userId );
        if ( userIndex === -1 ) {
            return res.status( 404 ).send( { "message": "User ID not found." } );
        }
        users.splice( userIndex, 1 );
        await fs.writeFile( 'users.json', JSON.stringify( users ) );
        res.status( 200 ).send( { "message": "User deleted successfully." } );
    } catch ( error ) {
        console.log( error );
        res.status( 500 ).send( { "message": "Error deleting user" } );
    }
} );
app.get( "/user", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';
        const users = JSON.parse( data );
        res.status( 200 ).send( users );
    } catch ( error ) {
        console.log( error );
        res.status( 500 ).send( { "message": "Error retrieving users" } );
    }
} );
app.get( "/user/getByName/:name", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';
        const users = JSON.parse( data );
        const user = users.find( user => user.name === req.params.name );
        if ( !user ) {
            return res.status( 404 ).send( { "message": "User name not found" } );
        }
        res.status( 200 ).send( user );
    } catch ( error ) {
        console.log( error );
        res.status( 500 ).send( { "message": "Error retrieving user" } );
    }
} );
app.get( "/user/filter", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';
        const users = JSON.parse( data );
        const { minAge } = req.query;
        let filteredUsers = users;
        if ( minAge ) {
            filteredUsers = filteredUsers.filter( user => user.age >= minAge );
        }
        if ( filteredUsers.length === 0 ) {
            return res.status( 404 ).send( { "message": "No user found" } );
        }
        res.status( 200 ).send( filteredUsers );
    } catch ( error ) {
        console.log( error );
        res.status( 500 ).send( { "message": "Error filtering users" } );
    }
} );
app.get( "/user/:id", async ( req, res ) => {
    try {
        const data = ( await fs.readFile( 'users.json', 'utf-8' ) ) || '[]';
        const users = JSON.parse( data );
        const userId = parseInt( req.params.id );
        const user = users.find( user => user.id === userId );
        if ( !user ) {
            return res.status( 404 ).send( { "message": "User not found" } );
        }
        res.status( 200 ).send( user );
    } catch ( error ) {
        console.log( error );
        res.status( 500 ).send( { "message": "Error retrieving user" } );
    }
} );
app.listen( 3000, () => {
    console.log( 'Server is running on port 3000' );
} );
