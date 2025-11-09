import { Create, DataTable, List, ReferenceField } from 'react-admin';
import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';
import { Edit, NumberInput, ReferenceInput, SimpleForm, TextInput } from 'react-admin';

export const RoomList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="hotel_id">
                <ReferenceField source="hotel_id" reference="Hotel" />
            </DataTable.Col>
            <DataTable.Col source="room_number" />
            <DataTable.Col source="room_type" />
            <DataTable.NumberCol source="price_per_night" />
            <DataTable.Col source="status" />
        </DataTable>
    </List>
);

export const RoomShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="hotel_id" reference="Hotel" />
            <TextField source="room_number" />
            <TextField source="room_type" />
            <NumberField source="price_per_night" />
            <TextField source="status" />
        </SimpleShowLayout>
    </Show>
);

export const RoomEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="hotel_id" reference="Hotel" />
            <TextInput source="room_number" />
            <TextInput source="room_type" />
            <NumberInput source="price_per_night" />
            <TextInput source="status" />
        </SimpleForm>
    </Edit>
);

export const RoomCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="hotel_id" reference="Hotel" />
            <TextInput source="room_number" />
            <TextInput source="room_type" />
            <NumberInput source="price_per_night" />
            <TextInput source="status" />
        </SimpleForm>
    </Create>
);