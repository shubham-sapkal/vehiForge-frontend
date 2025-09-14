

import {
    Typography, Box,
    Table,
    TableBody,
    TableCell as MuiTableCell,
    TableHead,
    TableRow,
    Chip
} from '@mui/material';

import { TableCell } from './components'

import { VirtualizedTablePropsType } from './interface'
import { FC } from 'react';

export const VirtualizedTable: FC<VirtualizedTablePropsType> = ( {
    headers = [],
    data = []
} ) => {

    return (
        <Box sx={{ overflow: 'auto', width: { xs: '280px', sm: 'auto' } }}>
            <Table
                aria-label="simple table"
                sx={{
                    whiteSpace: "nowrap",
                    mt: 2
                }}
            >
                <TableHead>
                    <TableRow>
                        { headers?.map( header => (
                            <MuiTableCell>
                            <Typography variant="subtitle2" fontWeight={600}>
                                {header?.title}
                            </Typography>
                        </MuiTableCell>
                        ) ) }
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((row) => (
                        <TableRow key={row.name}>
                            {headers?.map(header => (
                                <TableCell header={header} row={row} />
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    )

}