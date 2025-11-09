import { Create, DataTable, EmailField, List } from 'react-admin';
import { Show, SimpleShowLayout, TextField } from 'react-admin';
import { Edit, SimpleForm, TextInput } from 'react-admin';

const GuestFilters = [
    <TextInput label="Search" source="first_name" alwaysOn />,
];

export const GuestList = () => (
    <List filters={GuestFilters}>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="first_name" />
            <DataTable.Col source="last_name" />
            <DataTable.Col source="phone" />
            <DataTable.Col source="email">
                <EmailField source="email" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const GuestShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="first_name" />
            <TextField source="last_name" />
            <TextField source="phone" />
            <EmailField source="email" />
        </SimpleShowLayout>
    </Show>
);

export const GuestEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="first_name" />
            <TextInput source="last_name" />
            <TextInput source="phone" />
            <TextInput source="email" />
        </SimpleForm>
    </Edit>
);

export const GuestCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="first_name" />
            <TextInput source="last_name" />
            <TextInput source="phone" />
            <TextInput source="email" />
        </SimpleForm>
    </Create>
);