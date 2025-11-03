import { Flex } from "@chakra-ui/react"
import { AdminStatCard } from "./AdminStatCard"
import { LuDollarSign, LuShoppingCart, LuPackage, LuUsers } from "react-icons/lu"
import { formatIDR } from "@/utils/utils"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { GetTotalProduct, GetTotalRevenue } from "@/service/productService"
import { GetCountPendingOrder } from "@/service/orderService"
import { GetTotalUsers } from "@/service/userService"

export const DashboardStats = () => {

  const nav = useNavigate();
  
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [pendingOrders, setPendingOrders] = useState<number>(0);
  const [totalUsers, setTotalUsers] = useState<number>(0);
  const [totalProducts, setTotalProducts] = useState<number>(0);

  useEffect(()=>{
    const getAllStats = async () => {
      try{
        setTotalRevenue(await GetTotalRevenue());
        setPendingOrders(await GetCountPendingOrder());
        setTotalProducts(await GetTotalProduct());
        setTotalUsers(await GetTotalUsers());
      }
      catch(e){
        console.log(e)
      }
    }

    getAllStats()
  }, [])

  const navigateProductPage = () => {
    nav("/admin/products") 
  }

  return (
    <Flex
      gap={6}
      flexWrap={{ base: "wrap", lg: "nowrap" }}
    >
      <Flex flex="1" minW={{ base: "full", md: "calc(50% - 12px)", lg: "0" }}>
        <AdminStatCard
          icon={<LuDollarSign size={24} />}
          title="Total Revenue"
          value={formatIDR(totalRevenue || 0)}
          color="green.500"
          bgColor="green.50"
        />
      </Flex>
      <Flex flex="1" minW={{ base: "full", md: "calc(50% - 12px)", lg: "0" }}>
        <AdminStatCard
          icon={<LuShoppingCart size={24} />}
          title="Pending Orders"
          value={pendingOrders || 0}
          color="yellow.600"
          bgColor="yellow.50"
        />
      </Flex>
      <Flex flex="1" minW={{ base: "full", md: "calc(50% - 12px)", lg: "0" }}>
        <AdminStatCard
          icon={<LuUsers size={24} />}
          title="Total Users"
          value={totalUsers || 0}
          color="orange.500"
          bgColor="orange.50"
        />
      </Flex>
      <Flex 
        flex="1" 
        minW={{ base: "full", md: "calc(50% - 12px)", lg: "0" }}
        onClick={navigateProductPage}
        cursor={"pointer"}
      >
        <AdminStatCard
          icon={<LuPackage size={24} />}
          title="Total Products"
          value={totalProducts || 0}
          color="purple.500"
          bgColor="purple.50"
        />
      </Flex>
    </Flex>
  )
}