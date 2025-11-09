import { Admin, Resource, ListGuesser, ShowGuesser, EditGuesser, radiantDarkTheme, radiantLightTheme, CustomRoutes } from "react-admin";
import {createTrailbaseProvider} from "/workspaces/Final-A2-prep/my-admin/ra-trailbase.js";
import { HotelCreate, HotelEdit, HotelList, HotelShow } from "./Hotel";
import { GuestCreate, GuestEdit, GuestList, GuestShow } from "./Guest";
import { RoomCreate, RoomEdit, RoomList, RoomShow } from "./Room";
import { BookingCreate, BookingEdit, BookingList, BookingShow } from "./Booking";
import { PaymentCreate, PaymentEdit, PaymentList, PaymentShow } from "./Payment";
import { StaffCreate, StaffEdit, StaffList, StaffShow } from "./Staff";
import { CreateUser, LoginPage } from "./create_user";
import { Route } from "react-router-dom";

const TRAILBASE_URL = "https://curly-potato-jj4pqpqg9vg7cg9j-4000.app.github.dev/";
const {dataProvider, authProvider} = await createTrailbaseProvider (TRAILBASE_URL);

function App() {
  return(
  <Admin dataProvider={dataProvider} authProvider={authProvider}
  loginPage={LoginPage}
  theme={radiantLightTheme}
  darkTheme={radiantDarkTheme}>
    <CustomRoutes noLayout>
        <Route path="/create-user" element={<CreateUser />} />
    </CustomRoutes>
    <Resource name="Hotel" list={HotelList} show={HotelShow} edit={HotelEdit} create={HotelCreate} />
    <Resource name="Guest" list={GuestList} show={GuestShow} edit={GuestEdit} create={GuestCreate} />
    <Resource name="Room" list={RoomList} show={RoomShow} edit={RoomEdit} create={RoomCreate} />
    <Resource name="Booking" list={BookingList} show={BookingShow} edit={BookingEdit} create={BookingCreate} />
    <Resource name="Payment" list={PaymentList} show={PaymentShow} edit={PaymentEdit} create={PaymentCreate} />
    <Resource name="Staff" list={StaffList} show={StaffShow} edit={StaffEdit} create={StaffCreate} />
  </Admin>
);
}

export default App;