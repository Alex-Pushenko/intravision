import React, {FC} from 'react';
import IOneTask from "../../../shared/interfaces";
import '../index.scss'

interface OneTaskProps extends IOneTask{
    rowIndex?: number
    onTaskClick?: (task: IOneTask) => void
}

const OneTask: FC<OneTaskProps> = (props) => {
    const {
        id,
        name,
        description,
        createdAt,
        updatedAt,
        price,
        taskTypeId,
        taskTypeName,
        statusId,
        statusName,
        statusRgb,
        priorityId,
        priorityName,
        serviceId,
        serviceName,
        resolutionDatePlan,
        initiatorId,
        initiatorName,
        executorId,
        executorName,
        executorGroupId,
        executorGroupName,
        tags,
        rowIndex,
        onTaskClick
    } = props

    const borderColors = ['#f75394', '#fb9bc8', '#681c23']

    const handleClick = () => {
        if (onTaskClick) {
            onTaskClick(props);
        }
    }

    return (
        <tr
            className={'tasks-table__tr'}
            onClick={handleClick}
        >
            <td
                className={'tasks-table__tr-td'}
                style={{borderLeft: `4px solid ${borderColors[(rowIndex || 0) % 3]}`, paddingLeft: '1rem'}}
            >
                {id}
            </td>
            <td className={'tasks-table__tr-td'}>
                {name}
            </td>
            <td className={'tasks-table__tr-td'}>
                <p style={{backgroundColor: `${statusRgb}`, color: '#fff', borderRadius: '25px', padding: '8px 24px', textAlign: 'center'}}>{statusName}</p>
            </td>
            <td className={'tasks-table__tr-td'}>
                {executorName}
            </td>
        </tr>
    );
};

export default OneTask;