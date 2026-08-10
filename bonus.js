var longestCommonPrefix = function ( strs ) {
    if ( strs[ 0 ].length == 0 ) {
        return "";
    }
    let ans = "";
    for ( let j = 0; j < strs[ 0 ].length; j++ ) {
        ans += strs[ 0 ][ j ]
        for ( let i = 1; i < strs.length; i++ ) {

            if ( !strs[ i ].startsWith( ans ) ) {
                return ans.substring( 0, j );
            }
        }
    }
    return ans;

};
