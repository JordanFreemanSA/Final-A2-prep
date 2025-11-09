import { Create, DataTable, DateField, List, ReferenceField } from 'react-admin';
import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';
import { DateInput, Edit, NumberInput, ReferenceInput, SimpleForm, TextInput } from 'react-admin';

export const PaymentList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="booking_id">
                <ReferenceField source="booking_id" reference="Booking" />
            </DataTable.Col>
            <DataTable.NumberCol source="amount" />
            <DataTable.Col source="payment_date">
                <DateField source="payment_date" />
            </DataTable.Col>
            <DataTable.Col source="method" />
        </DataTable>
    </List>
);

export const PaymentShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="booking_id" reference="Booking" />
            <NumberField source="amount" />
            <DateField source="payment_date" />
            <TextField source="method" />
        </SimpleShowLayout>
    </Show>
);

export const PaymentEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="booking_id" reference="Booking" />
            <NumberInput source="amount" />
            <DateInput source="payment_date" />
            <TextInput source="method" />
        </SimpleForm>
    </Edit>
);

export const PaymentCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="booking_id" reference="Booking" />
            <NumberInput source="amount" />
            <DateInput source="payment_date" />
            <TextInput source="method" />
        </SimpleForm>
    </Create>
);