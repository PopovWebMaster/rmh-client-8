
import React, { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import './BacklightFileButton.scss';

// import { selectorData as scheduleResultSlise } from './../../../../redux/scheduleResultSlise.js';

import { AlertWindowContainer } from './../../../../components/AlertWindowContainer/AlertWindowContainer.js';

const BacklightFileButtonComponent = ( props ) => {

    let {
    } = props;

    let [ isOpen, setIsOpen ] = useState( false );

    const click = () => {
        setIsOpen( true );
    };

    return (<>

    
        <div 
            className = 'S_BacklightFileButton'
            
        >
            <AlertWindowContainer
                isOpen =        { isOpen }
                setIsOpen =     { setIsOpen }
                title =         'Подсветить файлы'
                width =         '60vw'
                height =        '90vh'
            >
                S_BacklightFileButton
            </AlertWindowContainer>
            <div
                className = 'S_BacklightFileButton_btn'
                onClick = { click }
            >
                <span className = 'icon-light-up icon'></span>
                <span className = 'text'>Подсветить файлы</span>
            </div>
            
        </div>
    </>
        
    )

};


export function BacklightFileButton( props ){

    // const scheduleResult = useSelector( scheduleResultSlise );

    // const dispatch = useDispatch();

    return (
        <BacklightFileButtonComponent
            { ...props }

            // aaaa = { ( callback ) => { dispatch( aaa( callback ) ) } }

        />
    );


}
