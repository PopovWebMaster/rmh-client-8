
import React, { useRef, useState, useEffect }   from "react";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import './A_Name.scss';

import { selectorData as applicationSlice, setCurrentAppIsChanged, setCurrentAppName } from './../../../../../../../../redux/applicationSlice.js';

// import { selectorData as applicationSlice, setCurrentAppIsChanged, setCurrentAppManagerNotes } from './../../../../../../../../redux/applicationSlice.js';

const A_NameComponent = ( props ) => {

    let {
        currentAppName,

        setCurrentAppIsChanged,
        setCurrentAppName,

        children,

    } = props;

    let [ value, setValue ] = useState( currentAppName );
    let inputRef = useRef();

    useEffect( () => {
        setValue( currentAppName );
    }, [ currentAppName ] );

    const change = ( e ) => {
        let val = e.target.value;
        setValue( val );
    }

    const accept = () => {
        let newName = value.trim();
        if( newName !== currentAppName ){
            // setCurrentAppManagerNotes( notesValue );
            if( newName === '' ){
                newName = '!!! Это поле не должно быть пустым';
            };
            setCurrentAppName( newName );
            setCurrentAppIsChanged( true );
        };
    };

    const enter = ( e ) => {
        if( e.which === 13 ){
            accept();
            inputRef.current.blur();
        };
    };

    const blur = () => {
        accept();
    }




    return (
        <div className = 'A_Name'>
            <h4>Название:</h4>

            <input 
                className = 'A_Name_input'
                type =      'text'
                ref =       { inputRef }
                maxLength = { 255 }
                value =     { value }
                onChange =  { change }
                onKeyDown = { enter }
                onBlur =    { blur }
            />

            <div className = 'A_Name_forChildrens'>{ children }</div>

        </div>
    )

};

export function A_Name( props ){

    const application = useSelector( applicationSlice );
    // const navigation = useSelector( navigationSlice );
    const dispatch = useDispatch();

    return (
        <A_NameComponent
            { ...props }
            currentAppNum = { application.currentAppNum }
            currentAppName = { application.currentAppName }
            currentAppType = { application.currentAppType }



            setCurrentAppIsChanged = { ( val ) => { dispatch( setCurrentAppIsChanged( val ) ) } }
            setCurrentAppName = { ( val ) => { dispatch( setCurrentAppName( val ) ) } }


            


        />
    );


}
