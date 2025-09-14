
import { HtmlTooltip } from '@/components'
import {
    IconInfoCircle
} from '@tabler/icons-react'

export const userMgmtTableHeaders = [
    {
        title: 'Username',
        accessor: 'username'
    },
    {
        title: 'Email',
        accessor: 'email'
    },
    {
        title: 'First Name',
        accessor: 'firstName'
    },
    {
        title: 'Last Name',
        accessor: 'lastName'
    },
    {
        title: 'Phone No.',
        accessor: 'phoneNo'
    },
    {
        title: 'Roles',
        accessor: 'role',
        type: 'special',
        specialRowFunction: ( row: any ) => {
            return <div key={row?.username} className='flex gap-4 w-full justify-between' >
                <div>{row?.roles?.length}</div>
                <HtmlTooltip
                    placement='top'
                    title={
                        <div className='flex flex-col'>
                            <div>Assigned Roles</div>
                            <div>
                                { row?.roles?.map( ( role: any, index: number ) => (
                                    <div key={index}> {role?.roleName} ({role?.permissionType}) </div>
                                    ))
                                }
                            </div>
                        </div>
                    }
                >
                    <IconInfoCircle />
                </HtmlTooltip>
            </div>
        }
    },
    {
        title: 'Actions',
        type: 'action',
        delete: (row: any) => {

        },
        edit: (row: any) => {

        }
    }
]

