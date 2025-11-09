import { Create, DataTable, List, ReferenceField } from 'react-admin';
import { Show, SimpleShowLayout, TextField } from 'react-admin';
import { Edit, ReferenceInput, SimpleForm, TextInput } from 'react-admin';

export const StaffList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="hotel_id">
                <ReferenceField source="hotel_id" reference="Hotel" />
            </DataTable.Col>
            <DataTable.Col source="name" />
            <DataTable.Col source="role" />
            <DataTable.Col source="contact" />
        </DataTable>
    </List>
);

export const StaffShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="hotel_id" reference="Hotel" />
            <TextField source="name" />
            <TextField source="role" />
            <TextField source="contact" />
        </SimpleShowLayout>
    </Show>
);


export const StaffEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="hotel_id" reference="Hotel" />
            <TextInput source="name" />
            <TextInput source="role" />
            <TextInput source="contact" />
        </SimpleForm>
    </Edit>
);

export const StaffCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="hotel_id" reference="Hotel" />
            <TextInput source="name" />
            <TextInput source="role" />
            <TextInput source="contact" />
        </SimpleForm>
    </Create>
);