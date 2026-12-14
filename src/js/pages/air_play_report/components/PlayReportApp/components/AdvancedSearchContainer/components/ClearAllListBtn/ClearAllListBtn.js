// ClearAllListBtn


import React from "react";

import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import { selectorData as playReportSlice, setAdvancedSearchisOnlyPremiers } from './../../../../../../../../redux/playReportSlice.js';

import './ClearAllListBtn.scss';

const ClearAllListBtnComponent = ( props ) => {

    let {
        // isOnlyPremiers, 
        // setIsOnlyPremiers,

        clickHandler,
        list,


        // advancedSearchisOnlyPremiers,
        // setAdvancedSearchisOnlyPremiers,

    } = props;




    return (<>{ list.length > 0? (
        <div className = 'PR_ClearAllListBtn'>

            
            <span
                onClick = { clickHandler }
            >удалить все</span>

        </div>
    ): '' }</>
        

    )

};

export function ClearAllListBtn( props ){

    const playReport = useSelector( playReportSlice );
    const dispatch = useDispatch();

    return (
        <ClearAllListBtnComponent
            { ...props }
            advancedSearchisOnlyPremiers = { playReport.advancedSearchisOnlyPremiers }
            setAdvancedSearchisOnlyPremiers = { ( val ) => { dispatch( setAdvancedSearchisOnlyPremiers( val ) ) } }

        />
    );


}
