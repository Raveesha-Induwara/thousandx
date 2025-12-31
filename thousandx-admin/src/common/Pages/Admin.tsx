import React, { FC, useEffect, useMemo, useState } from "react";
import { Dropdown, Layout, Menu, MenuProps, theme } from "antd";
import {
  TableOutlined,
  UserOutlined,
  DashboardOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAdminPanelContext } from "./AdminPanelContext";
import logo from "../../assets/images/logo.png";
import { useConnection, useUser } from "@sezenta/connection";
import { Helmet } from "react-helmet-async";

const { Content, Sider } = Layout;

export const Admin: FC = () => {
  const user = useUser();
  // const [user, setUser] = useState<any>();
  //const navigation = useNavigate();
  const ctx = useAdminPanelContext();
  const connection = useConnection();
  const navigate = useNavigate();
  const [masterData, setMasterData] = useState<{ _id: number; name: string }[]>(
    []
  );
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const selectedMenuKey = currentPath.split("/")[2];
  const selectedSubMenuKey = currentPath?.split("/")[3];

  useEffect(() => {
    if (user === null) {
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    connection
      .get("master-data", { params: { type: 1, limit: 100 } })
      .then((res) =>
        setMasterData(
          res.data.data.map((d: any) => ({ ...d, name: d.name.en }))
        )
      );
  }, [connection]);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        // eslint-disable-next-line jsx-a11y/anchor-is-valid
        <a
          onClick={() => {
            connection.logout();
            navigate("/login", { replace: true });
          }}
        >
          Logout
        </a>
      ),
    },
  ];
  // useEffect(() => {
  //   const tok = connection.getToken();
  //   if ((tok ?? '') === '') {
  //     navigate('/login', { replace: true });
  //   } else {
  //     setUser(jwtDecode(tok));
  //   }
  // }, [connection, navigate]);

  const menu = useMemo(() => {
    const menu: any[] = [];
    menu.push({
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
      onClick: () => navigate("/admin/dashboard"),
    });
    menu.push({
      key: "users",
      icon: <UserOutlined />,
      label: "Users",
      onClick: () => navigate("/admin/users"),
    });
    menu.push({
      key: "admin-users",
      icon: <UserOutlined />,
      label: "Admin Users",
      onClick: () => navigate("/admin/admin-users"),
    });
    menu.push({
      key: "bookings",
      icon: <UnorderedListOutlined />,
      label: "Bookings",
      onClick: () => navigate("/admin/bookings"),
    });
    menu.push({
      key: "master-data",
      icon: <TableOutlined />,
      label: "Master Data",
      children: masterData.map((md) => ({
        key: `master-data-${md._id}`,
        icon: <TableOutlined />,
        label: md.name,
        onClick: () => navigate(`/admin/master-data/${md._id}`),
      })),
    });
    return menu;
  }, [masterData, navigate]);

  return (
    <>
      <Helmet>
        <title>1000X Admin Panel</title>
      </Helmet>

      <Layout className="h-screen flex-">
        <Sider
          width={300}
          breakpoint="lg"
          collapsible
          collapsedWidth="60"
          collapsed={collapsed}
          onBreakpoint={(broken) => {
            console.log(broken);
          }}
          onCollapse={(value) => setCollapsed(value)}
        >
          {!collapsed && (
            <div className="p-4 bg-white h-[64px]">
              <img alt="logo" src={logo} className="max-w-[100px] mx-auto" />
            </div>
          )}
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[
              selectedSubMenuKey
                ? `${selectedMenuKey}-${selectedSubMenuKey}`
                : selectedMenuKey,
            ]}
            defaultOpenKeys={[selectedSubMenuKey ? selectedMenuKey : ""]}
            items={menu}
          />
        </Sider>

        <Layout className="h-screen relative pt-[64px]">
          <div
            className="shadow flex items-center justify-center absolute left-0 top-0 right-0 z-[1000] px-4 h-[64px]"
            style={{ background: colorBgContainer }}
          >
            <div className="max-w-[1600px] w-full flex items-center justify-between">
              <h2 className="text-2xl font-bold">{ctx.title}</h2>
              <Dropdown trigger={["click"]} menu={{ items }}>
                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                <a
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div className="flex items-center gap-2 h-[60px]">
                    <UserOutlined />
                    {user?.firstName}
                  </div>
                </a>
              </Dropdown>
            </div>
          </div>

          {/* <Header style={{ background: colorBgContainer }}>
           <h2>{ctx.title}</h2>
           <Dropdown trigger={['click']} menu={{ items }}>
             <a
               onClick={(e) => {
                 e.preventDefault();
               }}>
               <div className="flex items-center gap-2 h-[60px]">
                 <UserOutlined />
                 {user?.firstName}
               </div>
             </a>
           </Dropdown>
          </Header> */}

          <Content className="p-4  overflow-y-scroll min-h-fit">
            <div className="bg-white p-4">
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
    </>
  );
};
