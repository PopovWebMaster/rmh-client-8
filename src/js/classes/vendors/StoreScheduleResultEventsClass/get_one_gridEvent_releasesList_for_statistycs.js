

export const get_one_gridEvent_releasesList_for_statistycs = ( releases ) => {
    let result = [];

    let lastStartTime = 0;

    for( let i = 0; i < releases.length; i++ ){
        let {
            releaseDuration,
            releaseName,
            startTime,
        } = releases[ i ];

        if( i === 0 ){
            lastStartTime = startTime;
        };

        result.push({
            startTime: lastStartTime,
            releaseName,
            releaseDuration,
        });


        // console.dir( 'releases' );
        // console.dir( releases[ i ] );

        lastStartTime = lastStartTime + releaseDuration;
    };

    return result;

}