import { Create, DataTable, DateField, List, ReferenceField } from 'react-admin';
import { Show, SimpleShowLayout, TextField } from 'react-admin';
import { DateInput, Edit, ReferenceInput, SimpleForm, TextInput } from 'react-admin';

export const BookingList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="guest_id">
                <ReferenceField source="guest_id" reference="Guest" />
            </DataTable.Col>
            <DataTable.Col source="room_id">
                <ReferenceField source="room_id" reference="Room" />
            </DataTable.Col>
            <DataTable.Col source="check_in_date">
                <DateField source="check_in_date" />
            </DataTable.Col>
            <DataTable.Col source="check_out_date">
                <DateField source="check_out_date" />
            </DataTable.Col>
            <DataTable.Col source="status" />
        </DataTable>
    </List>
);

export const BookingShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="guest_id" reference="Guest" />
            <ReferenceField source="room_id" reference="Room" />
            <DateField source="check_in_date" />
            <DateField source="check_out_date" />
            <TextField source="status" />
        </SimpleShowLayout>
    </Show>
);

export const BookingEdit = () => (
    <Edit>
        <SimpleForm>
            <ReferenceInput source="guest_id" reference="Guest" />
            <ReferenceInput source="room_id" reference="Room" />
            <DateInput source="check_in_date" />
            <DateInput source="check_out_date" />
            <TextInput source="status" />
        </SimpleForm>
    </Edit>
);

export const BookingCreate = () => (
    <Create>
        <SimpleForm>
            <ReferenceInput source="guest_id" reference="Guest" />
            <ReferenceInput source="room_id" reference="Room" />
            <DateInput source="check_in_date" />
            <DateInput source="check_out_date" />
            <TextInput source="status" />
        </SimpleForm>
    </Create>
);