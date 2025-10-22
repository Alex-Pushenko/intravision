import React from 'react';
import '../index.scss'
import {SubmitHandler, useForm} from "react-hook-form";
import IOneTask from "../../../shared/interfaces";

interface Props{
    close: () => void
}

const CreateTask = ({close}: Props) => {
    const{
        register,
        handleSubmit,
        formState:{errors},
        setError
    } = useForm<IOneTask>()

    const submit: SubmitHandler<IOneTask> = async(data: any)=> {
        try{
            const res = await fetch(`http://intravision-task.test01.intravision.ru/api/3e369787-a792-4a14-869f-dae8a57b2299/Tasks`, {
                method: 'POST',
                headers:{
                    'Content-Type': 'application/json-patch+json'
                },
                body: JSON.stringify(data)
            });
            if(res.status === 200){
                alert('Задача добавлена')
                close()
            } else if(res.status === 500 || res.status === 500){
                setError('root', {type: 'custom', message: 'Ошибка в создании заявки'})
                alert('Ошибка в создании заявки')
            } else if(res.status === 400){
                setError('root', {type: 'custom', message: 'Bad request'})
                alert('Bad request')
            }
        } catch (err){
            console.log(err)
        }
    }

    return (
        <form
            className={'create-task'}
            onSubmit={handleSubmit(submit)}
        >
            <label className={'create-task__label'}>
                Название
            <textarea
                id="1"
                rows={10}
                className={'create-task__label-textarea'}
                {...register('name', {required: true})}
            />
            </label>

            <label className={'create-task__label'}>
                Описание
            <textarea
                id="1"
                rows={10}
                className={'create-task__label-textarea'}
                {...register('description', {required: true})}
            />
            </label>
            <input type="text" className={'hide-element'} {...register('taskTypeId')} value={57441}/>
            <input type="text" className={'hide-element'} {...register('statusId')} value={74883}/>
            <input type="text" className={'hide-element'} {...register('tags.0')} value={69070}/>

            <button className={'create-button'}>Сохранить</button>
        </form>
    );
};

export default CreateTask;