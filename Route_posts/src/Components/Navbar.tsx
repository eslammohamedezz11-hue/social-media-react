import { Dropdown, Label, Tabs } from "@heroui/react";
import logo from "../assets/download.svg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { UserContext } from "../Context/UserContext";

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);
  const { setIsLoggedin, setUserToken } = useContext(AuthContext);

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const path = pathname.toLowerCase().replace(/\/+$/, "");
  const activeTab =
    path === "/profile" ? "profile" : path === "/notification" ? "notification" : "feed";

  function logout() {
    localStorage.removeItem("userToken");
    setIsLoggedin(false);
    setUserToken(null);
    setUser(null);
    navigate("/login", { replace: true });
  }

  return (
    <nav className="bg-gray-400 p-0 sticky top-0 inset-e-0 inset-s-0 z-9999">
      <div className="bg-gray-50 inset-s-0 inset-e-0 top-0 z-10">
        <div className="container mx-auto flex p-4 justify-between items-center">
          <Link to="/" className="flex gap-2">
            <img src={logo} alt="Logo" width={80} />
            <h1 className="text-2xl font-bold">Route Posts</h1>
          </Link>

          <Tabs
            className="w-full max-w-md"
            selectedKey={activeTab}
            keyboardActivation="manual"
          >
            <Tabs.ListContainer>
              <Tabs.List aria-label="Options">
                <Tabs.Tab id="feed" onPress={() => navigate("/")}>
                  Feed
                  <Tabs.Indicator />
                </Tabs.Tab>

                <Tabs.Tab id="profile" onPress={() => navigate("/profile")}>
                  Profile
                  <Tabs.Indicator />
                </Tabs.Tab>

                <Tabs.Tab id="notification" onPress={() => navigate("/notification")}>
                  Notification
                  <Tabs.Indicator />
                </Tabs.Tab>
              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>

          <div className="nav-actions">
            <Dropdown>
              <Dropdown.Trigger aria-label="Account menu">
                <span className="inline-flex items-center gap-2 cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg">
                  {user?.name}
                  <img
                    src={user?.photo}
                    alt={user?.name}
                    className="size-10 rounded-full object-cover"
                  />
                </span>
              </Dropdown.Trigger>

              <Dropdown.Popover>
                <Dropdown.Menu
                  aria-label="Account options"
                  onAction={(key) => {
                    if (key === "profile") navigate("/profile");
                    if (key === "logout") logout();
                  }}
                >
                  <Dropdown.Item id="profile" textValue="profile">
                    <Label>Profile</Label>
                  </Dropdown.Item>

                  <Dropdown.Item id="settings" textValue="Settings">
                    <Label>Settings</Label>
                  </Dropdown.Item>

                  <Dropdown.Item id="logout" textValue="logout" variant="danger">
                    <Label>Logout</Label>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        </div>
      </div>
    </nav>
  );
}
