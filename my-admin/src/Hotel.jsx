import { Create, DataTable, List } from 'react-admin';
import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';
import { Edit, NumberInput, SimpleForm, TextInput } from 'react-admin';

const HotelFilters = [
    <TextInput label="Search by hotel" source="name" alwaysOn />,
    
];

export const HotelList = () => (
    <List  filters={HotelFilters}>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="name" />
            <DataTable.Col source="location" />
            <DataTable.NumberCol source="rating" />
        </DataTable>
    </List>
);

export const HotelShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="name" />
            <TextField source="location" />
            <NumberField source="rating" />
        </SimpleShowLayout>
    </Show>
);


export const HotelEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="name" />
            <TextInput source="location" />
            <NumberInput source="rating" />
        </SimpleForm>
    </Edit>
);

export const HotelCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="name" />
            <TextInput source="location" />
            <NumberInput source="rating" />
        </SimpleForm>
    </Create>
);