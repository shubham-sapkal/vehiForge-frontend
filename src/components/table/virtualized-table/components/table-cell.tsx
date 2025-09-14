
import {
    Typography,
    TableCell as MuiTableCell
} from '@mui/material';

import {
    IconEdit,
    IconTrash
} from '@tabler/icons-react'

export const TableCell = ({
    header, 
    row
}) => {

    const renderValue = ( header, row ) => {

        switch (header?.type) {
            case 'special':
                return header?.specialRowFunction(row)
            case 'action':
                return <div className=' flex gap-4'>
                    { header?.edit && <IconEdit color='blue' className='cursor-pointer'/>}
                    { header?.delete && <IconTrash color='red' className='cursor-pointer bg-red-500 ' />}
                </div>
        }

        return row?.[header?.accessor]

    }


    return <MuiTableCell>
        <Typography
            sx={{
                fontSize: "15px",
                fontWeight: "500",
            }}
        >
            {renderValue(header, row)}
        </Typography>
    </MuiTableCell>

}