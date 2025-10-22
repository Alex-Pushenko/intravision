import React, {useEffect, useState} from 'react';
import './index.scss'
import OneTask from "./oneTask";
import IOneTask, {IStatus, IUser} from '../../shared/interfaces/index'
import Modal from "../../components/modal";
import CreateTask from "./create_task";
import UpdateTask from "./update_task";

// interface TaskApiResponse {
//     "@odata.context": string;
//     value: IOneTask[];
// }

const Tasks = () => {
    const [task, setTask] = useState<IOneTask[]>([])
    const [user, setUser] = useState<IUser[]>([])
    const [status, setStatus] = useState<IStatus[]>([])
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false)
    const [showTaskModal, setShowTaskModal] = useState(false)
    const [selectedTask, setSelectedTask] = useState<IOneTask | null>(null)

    const openTaskModal = (task: IOneTask) => {
        setSelectedTask(task)
        setShowTaskModal(true)
    }

    useEffect(() => {
        try{
            fetch(`http://intravision-task.test01.intravision.ru/odata/tasks?tenantguid=3e369787-a792-4a14-869f-dae8a57b2299`)
                .then((res) => res.json())
                .then((data: { value: IOneTask[] }) => {
                    setTask(data.value)
                })
                .catch((err) => {
                    console.log(err);
                });
        } catch (err){
            console.log(err)
        }
        finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetch(`http://intravision-task.test01.intravision.ru/api/3e369787-a792-4a14-869f-dae8a57b2299/Statuses`)
            .then((res) => res.json())
            .then((data) => {
                setStatus(data)
            })
            .catch((err) => {
                console.log(err);
            });

        fetch(`http://intravision-task.test01.intravision.ru/api/3e369787-a792-4a14-869f-dae8a57b2299/Users`)
            .then((res) => res.json())
            .then((data) => {
                setUser(data)
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    const closeModal = () => {
        setShowModal(false)
        setShowTaskModal(false)
        setSelectedTask(null)
    }

    if(loading){
        return (
            <div>Загрузка...</div>
        )
    }

    return (
        <section>
            <h1 className={'page-title'}>Заявки</h1>
            <button
                onClick={() => setShowModal(true)}
                className={'create-button'}
                style={{marginLeft: '15rem'}}
            >
                Создать заявку
            </button>
            {showModal &&
                <Modal
                    active={showModal}
                    title={'Новая заявка'}
                    close={closeModal}
                >
                    <CreateTask close={closeModal}/>
                </Modal>
            }

            {showTaskModal && selectedTask &&
                <Modal
                    active={showTaskModal}
                    title={`№ ${selectedTask.id}`}
                    subtitle={selectedTask.name}
                    close={closeModal}
                >
                    <UpdateTask
                        taskId={selectedTask.id}
                        status={status}
                        user={user}
                    />
                </Modal>
            }

            <div className="table">
                <table className="tasks-table">
                    <thead className="tasks-table__thead">
                    <tr>
                        <th className="tasks-table__thead-th">ID</th>
                        <th className="tasks-table__thead-th">Название</th>
                        <th className="tasks-table__thead-th">Статус</th>
                        <th className="tasks-table__thead-th">Исполнитель</th>
                    </tr>
                    </thead>
                    <tbody>
                    {task.map((i, index) =>
                        <OneTask
                            {...i}
                            rowIndex={index}
                            key={i.id}
                            onTaskClick={openTaskModal}
                        />
                    )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default Tasks;