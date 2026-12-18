import { teamType } from "@/interFace/interFace"
import thumb1 from "../../public/assets/img/team/bojan.jpeg"

const teams:teamType[] = [
    {
        id:1,
        img:thumb1,
        title: "Bojan Obradović",
        designation: "Direktor",
        socialIcons: [
            {
                id: 1,
                icon: "fab fa-twitter",
                url: "https://twitter.com/"
            },
            {
                id: 2,
                icon: "fab fa-facebook-f",
                url: "https://www.facebook.com/knjigovodstvenibiropanda"
            },
            {
                id: 3,
                icon: "fab fa-pinterest-p",
                url: "https://www.pinterest.com/"
            },
            {
                id: 4,
                icon: "fab fa-instagram",
                url: "https://www.instagram.com/"
            }
        ]
    },
]

export default teams