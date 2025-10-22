import React, {PropsWithChildren, useEffect, useState} from 'react';
import './index.scss'

interface Props{
    active: boolean,
    title: string,
    subtitle?: string,
    close: () => void
}

const Modal = ({active, title, subtitle, close, children}: PropsWithChildren<Props>) => {
    const [closing, setClosing] = useState(false)

    const handleClose = () => {
        setClosing(true)
        setTimeout(() => {
            close();
        }, 500)
    }

    // useEffect(() => {
    //     if(active){
    //         document.body.classList.add('modal-open')
    //     }
    //     return() => {
    //         document.body.classList.remove('modal-open')
    //     }
    // }, [active]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && active) {
                handleClose();
            }
        }

        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [active]);

    return (
        <>
            {active ?
                <section className={`modal ${closing ? 'modal-closing' : ''}`} onClick={handleClose}>
                    <div className='modal-content' onClick={e => e.stopPropagation()}>
                        <div className={'modal-header'}>
                            <div className={'modal-header__title'}>
                                <p className={'modal-header__title-close'} onClick={handleClose}>&times;</p>
                                <h2 className={'modal-header__title-text'}>{title}</h2>
                                {subtitle && <h2 className={'modal-header__title-subtitle'}>{subtitle}</h2>}
                            </div>
                        </div>
                        <div className={'modal-body'}>
                            {children}
                        </div>
                    </div>
                </section>
            :
                <>
                </>
            }
        </>
    );
};

export default Modal;