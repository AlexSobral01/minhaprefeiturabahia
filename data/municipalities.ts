export interface Municipality {
  id: number;
  name: string;
  slug: string;
  ibgeCode: string;
  description: string;
  image: string;
}

export const municipalities: Municipality[] = [
  {
    id: 1,
    name: "Jacaraci",
    slug: "jacaraci",
    ibgeCode: "2917409",
    description: "Conheça a história, os indicadores e as informações de Jacaraci.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtOS8w2HZpvU2nEtm5aiKH3-yidHtiLolYd59c_C3t6Q&s=10",
  },
  {
    id: 2,
    name: "Licínio de Almeida",
    slug: "licinio-de-almeida",
    ibgeCode: "2919405",
    description: "Explore os dados e as características de Licínio de Almeida.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2cIuXr6JmvocjuMxD7eopuTDctzJq35Co_PFLavPn7g&s=10",
  },
  {
    id: 3,
    name: "Mortugaba",
    slug: "mortugaba",
    ibgeCode: "2921807",
    description: "Descubra informações sobre a população e a economia de Mortugaba.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqcKesHoSgsxgXshRnSXgz3YYVlVG3LoRVomUQ0_vwsw&s=10",
  },
  {
    id: 4,
    name: "Caculé",
    slug: "cacule",
    ibgeCode: "2905008",
    description: "Acompanhe os indicadores e as informações de Caculé.",
    image: "https://imgs.search.brave.com/DxnFEfvgQDqPW1T9Tx4e_CNXZpisEiYMFZu7444eIv4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS1jZG4udHJpcGFk/dmlzb3IuY29tL21l/ZGlhL3Bob3RvLW8v/MDUvMGYvMjQvNTMv/Y2FjdWxlLmpwZw",
  },
  {
    id: 5,
    name: "Condeúba",
    slug: "condeuba",
    ibgeCode: "2908705",
    description: "Conheça os dados públicos e a realidade de Condeúba.",
    image: "https://imgs.search.brave.com/VA0K7m838UPRN9rDvOvOTPzQrcOC_cTsJrCtrNBH2es/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vp/MUd4b2ltbWZPZmIz/MUI4bFNmV0tIS0tx/Nl9qT0VPQWFrYk5K/b3pveHFhaWloek5N/UGJmdkRwVWE5UWZG/cVJyNzBuSmUtRktM/czNiVW9RMGh4bXhN/bWRnY0lQRFBlOTE0/al92UmxnQlIwdDRu/RHNncmMzZngyZFUx/SEQyVlNJTlF1a1JM/d054MUVjUmMvczQw/MC9mb3RvLXBhbm9y/YW1pY2EtY29uZGV1/YmEtMDYuanBn",
  },
];