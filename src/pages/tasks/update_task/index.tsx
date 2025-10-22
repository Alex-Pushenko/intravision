import React, {FC, useEffect, useState} from 'react';
import {useForm} from 'react-hook-form';
import IOneTask, {IStatus, IUpdateTask, IUser} from "../../../shared/interfaces";
import './index.scss'
import pen from '../../../shared/assets/icons/pen.png'
import calendar from '../../../shared/assets/icons/calendar.png'

interface IUpdateTaskProps {
    taskId: number;
    status: IStatus[]
    user: IUser[]
}

const UpdateTask: FC<IUpdateTaskProps> = ({ taskId, status, user }) => {
    const [task, setTask] = useState<IOneTask | null>(null);
    const [loading, setLoading] = useState(true);
    const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
    const [isExecutorDropdownOpen, setIsExecutorDropdownOpen] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch
    } = useForm<IUpdateTask>();

    useEffect(() => {
        fetchTask();
    }, [taskId]);

    useEffect(() => {
        if (task) {
            setValue('id', task.id);
            setValue('name', task.name);
            setValue('description', task.description);
            setValue('price', task.price);
            setValue('taskTypeId', task.taskTypeId);
            setValue('statusId', task.statusId);
            setValue('priorityId', task.priorityId);
            setValue('serviceId', task.serviceId);
            setValue('resolutionDatePlan', task.resolutionDatePlan);
            setValue('tags', task.tags.map(tag => tag.id));
            setValue('initiatorId', task.initiatorId);
            setValue('executorId', task.executorId);
            setValue('executorGroupId', task.executorGroupId);
        }
    }, [task, setValue]);

    const fetchTask = async () => {
        try {
            setLoading(true);
            const res = await fetch(`http://intravision-task.test01.intravision.ru/api/3e369787-a792-4a14-869f-dae8a57b2299/Tasks/${taskId}`);
            const data: IOneTask = await res.json();
            setTask(data);
        } catch (error) {
            console.error('Ошибка загрузки задачи: ', error);
        } finally {
            setLoading(false);
        }
    };

    const sendUpdate = async (updateFields: Partial<IUpdateTask> = {}) => {
        if (!task) return false;

        try {
            const currentFormData = {
                id: task.id,
                name: task.name,
                description: task.description,
                price: task.price,
                taskTypeId: task.taskTypeId,
                statusId: task.statusId,
                priorityId: task.priorityId,
                serviceId: task.serviceId,
                resolutionDatePlan: task.resolutionDatePlan,
                tags: [],
                initiatorId: task.initiatorId,
                executorId: task.executorId,
                executorGroupId: task.executorGroupId,
                ...updateFields
            };

            const res = await fetch(`http://intravision-task.test01.intravision.ru/api/3e369787-a792-4a14-869f-dae8a57b2299/Tasks`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json-patch+json',
                },
                body: JSON.stringify(currentFormData)
            });

            if (res.ok) {
                await fetchTask();
                return true;
            } else {
                const errorText = await res.text();
                alert('Ошибка при обновлении: ' + errorText);
                return false;
            }
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    // обновление статуса
    const updateStatus = async (newStatusId: number) => {
        if (!task) {
            return;
        }
        setValue('statusId', newStatusId);
        const success = await sendUpdate({ statusId: newStatusId });
        if (success) {
            setIsStatusDropdownOpen(false);
        }
    };

    // обновление исполнителя
    const updateExecutor = async (newUserId: number) => {
        setValue('executorId', newUserId); // обновляем значение в форме
        const success = await sendUpdate({ executorId: newUserId });
        if (success) {
            setIsExecutorDropdownOpen(false);

        }
    };

    // отправка комментария
    const onCommentSubmit = async (data: IUpdateTask) => {
        if (!data.comment?.trim() || !task) return;

        try {
            const success = await sendUpdate({ comment: data.comment });
            if (success) {
                reset({
                    ...watch(),
                    comment: ''

                });
            }
        } catch (error) {
            console.error('Ошибка при добавлении комментария:', error);
        }
    };

    // закрытие выпадающих списков при клике вне их области
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.update-task__aside-status') && !target.closest('.status-dropdown')) {
                setIsStatusDropdownOpen(false);
            }
            if (!target.closest('.executor-dropdown-container') && !target.closest('.executor-dropdown')) {
                setIsExecutorDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    if (loading) return <div>Загрузка...</div>;
    if (!task) return <div>Задача не найдена</div>;

    const resolutionPlanDate = new Date(task.resolutionDatePlan).toLocaleString('ru', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <section className={"update-task"}>
            <section className={'update-task__main'}>
            <div className={'update-task__main-info'}>
                <h6 className={'update-task__main-info-title'}>Описание:</h6>
                <p  className={'update-task__main-info-text'}>{task.description}</p>
            </div>

            <form onSubmit={handleSubmit(onCommentSubmit)} className={"comment-form"}>
                <textarea
                    {...register('comment', { required: true })}
                    rows={10}
                    placeholder="Добавление комментариев"
                    className={'comment-form__input'}
                />
                <button type="submit" className={"create-button"}>
                    Сохранить
                </button>
            </form>

            <div className={"comments-section"}>
                <div className={"comments-section__list"}>
                    {task.lifetimeItems && task.lifetimeItems.length > 0 ? (
                        task.lifetimeItems
                            .filter(item => item.comment)
                            .map((item, index) => (
                                <div key={index} className={'comments-section__list-item'}>
                                    <div className={'comments-section__list-item-header'}>
                                        <div className={'white-circle'}></div>
                                        <div className={'comments-section__list-item-header-info'}>
                                            <p>{item.userName}</p>
                                            <span>{new Date(item.createdAt).toLocaleString()} прокомментировал</span>
                                        </div>
                                    </div>
                                    <div className={'comments-section__list-item-text'}>{item.comment}</div>
                                </div>
                            ))
                    ) : (
                        <p>Нет комментариев</p>
                    )}
                </div>
            </div>
            </section>
            <aside className={'update-task__aside'}>
                <div
                    className={'update-task__aside-block'}
                >
                    <div
                        className={'update-task__aside-status'}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsStatusDropdownOpen(!isStatusDropdownOpen);
                        }}
                    >
                        <div
                            className={'update-task__aside-status-rgb'}
                            style={{backgroundColor: `${task.statusRgb}`}}
                        >
                        </div>
                        <p className={'update-task__aside-status-text'}>{task.statusName}</p>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>

                    {isStatusDropdownOpen && (
                        <div
                            className={'update-task__aside-dropdown'}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {status.map((statusItem) => (
                                <div
                                    key={statusItem.id}
                                    className={'update-task__aside-dropdown-item'}
                                    onMouseDown={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateStatus(statusItem.id);
                                    }}
                                >
                                    <div
                                        className={'update-task__aside-status-rgb'}
                                        style={{backgroundColor: statusItem.rgb}}>
                                    </div>
                                    {statusItem.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className={'update-task__aside-block'}>
                    <div className={'update-task__aside-block-flex'}>
                        <h6 className={'update-task__aside-block-title'}>Заявитель</h6>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>
                    <p className={'update-task__aside-block-text'}>
                        {task.initiatorName}
                    </p>
                </div>

                <div className={'update-task__aside-block'}>
                    <div className={'update-task__aside-block-flex'}>
                        <h6 className={'update-task__aside-block-title'}>Создана</h6>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>
                        <p className={'update-task__aside-block-text'}>
                            {task.initiatorName}
                        </p>
                </div>

                <div
                    className={'update-task__aside-block'}
                    onClick={() => setIsExecutorDropdownOpen(!isExecutorDropdownOpen)}
                >
                    <div className={'update-task__aside-block-flex'}>
                        <h6 className={'update-task__aside-block-title'}>Исполнитель</h6>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>
                    <p className={'update-task__aside-block-text'}>
                            {task.executorName}
                        </p>

                    {isExecutorDropdownOpen && (
                        <div className={'update-task__aside-dropdown'}>
                            {user.map((userItem) => (
                                <div
                                    key={userItem.id}
                                    className={'update-task__aside-dropdown-item'}
                                    onMouseDown={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateExecutor(userItem.id);
                                    }}
                                >
                                    {userItem.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className={'update-task__aside-block'}>
                    <div className={'update-task__aside-block-flex'}>
                        <h6 className={'update-task__aside-block-title'}>Приоритет</h6>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>
                    <p className={'update-task__aside-block-text'}>
                       {task.priorityName}
                    </p>
                    </div>

                <div className={'update-task__aside-block'}>
                    <div className={'update-task__aside-block-flex'}>
                        <h6 className={'update-task__aside-block-title'}>Срок</h6>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>
                    <div className={'update-task__aside-block-flex'}>
                        <img src={calendar} alt="календарь" className={'update-task__aside-block-icon-calendar'}/>
                        <p className={'update-task__aside-block-text'}>
                            {resolutionPlanDate}
                        </p>
                    </div>
                </div>

                <div className={'update-task__aside-block'}>
                    <div className={'update-task__aside-block-flex'}>
                        <h6 className={'update-task__aside-block-title'}>Теги</h6>
                        <img src={pen} alt="карандаш" className={'update-task__aside-block-icon'}/>
                    </div>
                    <div className={'update-task__aside-block-flex'}>
                        {task.tags.map((i) =>
                            <p
                                key={i.id}
                                className={'update-task__aside-block-tags'}
                            >
                                {i.name}
                            </p>
                        )}
                    </div>
                </div>
            </aside>
        </section>
    );
};

export default UpdateTask;