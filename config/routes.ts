import component from "@/locales/en-US/component";
import path from "node:path";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/product',
		name: 'Quản lý sản phẩm',
		icon: 'ShopOutlined',
		component: './QuanLySanPham',
	},
	{
		path: '/trochoi',
		name: 'Trò chơi',
		icon: 'PlayCircleOutlined',
		component: './TroChoi',
	},
	{
		path: '/study',
		name: 'quản lý học tập',
		component: './QuanLyHocTap',
		icon: 'BookOutlined',	

	},
	{
		path: '/oan-tu-ti',
		name: 'Oẳn tù tì',
		icon: 'ScissorOutlined',
		component: './OanTuTi',
	},
	{
		path: '/dat-lich',
		name: 'Đặt lịch hẹn',
		icon: 'CalendarOutlined',
		component: './Booking',
	},
	{
		path: '/quan-ly-so',
		name: 'Counter',
		icon: 'PlusOutlined',
		component: './QuanLySo',
	},
	{
		path: '/cau-lac-bo',
		name: 'Câu lạc bộ',
		icon: 'TeamOutlined',
		component: './CauLacBo',
	},
	{
		path: '/ke-hoach-du-lich',
		name: 'Kế hoạch du lịch',
		icon: 'CompassOutlined',
		component: './KeHoachDuLich',
	},
	{
		path: '/quan-ly-khoa-hoc',
		name: 'Quản lý khóa học',
		icon: 'BookOutlined',
		component: './QuanLyKhoaHoc',
	},
	{
		path: '/blog-ca-nhan',
		name: 'Blog Cá Nhân',
		icon: 'EditOutlined',
		component: './BlogCaNhan',
	},
	{
		path: '/fitnessapp',
		name: 'FitnessApp',
		icon: 'HeartOutlined',
		component: './FitnessApp',
		
	},
	{
		path: '/quan-ly-cong-viec',
		name: 'Quản lý công việc',
		icon: 'CheckSquareOutlined',
		component: './QuanLyCongViec',
	},
	// {
	// 	path: '/dat-lich',
	// 	name: 'Đặt lịch hẹn',
	// 	icon: 'CalendarOutlined',
	// 	component: './DatLich',
	// },
	
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},

	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];