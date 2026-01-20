import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Team member photos
import prasanaPhoto from "@/assets/team/prasana.png";
import vigneshPhoto from "@/assets/team/vignesh.png";
import dhileepkumarPhoto from "@/assets/team/dhileepkumar.png";
import jessyPhoto from "@/assets/team/jessy.png";
import karthikaPhoto from "@/assets/team/karthika.png";
import santhoshPhoto from "@/assets/team/santhosh.png";
import karthigaPhoto from "@/assets/team/karthiga.png";
import keerthanaPhoto from "@/assets/team/keerthana.png";
import lebinaPhoto from "@/assets/team/lebina.png";
import akileshPhoto from "@/assets/team/akilesh.png";
import bharathPhoto from "@/assets/team/bharath.png";
import gayathriPhoto from "@/assets/team/gayathri.png";
import hariPhoto from "@/assets/team/hari.png";
import sharnithaPhoto from "@/assets/team/sharnitha.png";
import naveenPhoto from "@/assets/team/naveen.png";
import kathirPhoto from "@/assets/team/kathir.png";
import subhikshaPhoto from "@/assets/team/subhiksha.png";
import santhiyaPhoto from "@/assets/team/santhiya.png";
import priyaPhoto from "@/assets/team/priya.png";
import vaishuPhoto from "@/assets/team/vaishu.png";
import dharshanPhoto from "@/assets/team/dharshan.png";
import gokulPhoto from "@/assets/team/gokul.png";
import hemaPhoto from "@/assets/team/hema.png";
import kishorePhoto from "@/assets/team/kishore.png";
import manojPhoto from "@/assets/team/manoj.png";
// Team F members
import memberF1Photo from "@/assets/team/member-f1.png";
import memberF2Photo from "@/assets/team/member-f2.png";
import memberF3Photo from "@/assets/team/member-f3.png";
import memberF4Photo from "@/assets/team/member-f4.png";
import memberF5Photo from "@/assets/team/member-f5.png";
import memberF6Photo from "@/assets/team/member-f6.png";
import memberF7Photo from "@/assets/team/member-f7.png";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
}

interface Team {
  id: string;
  name: string;
  description: string;
  members: TeamMember[];
}

const teamsData: Team[] = [
  {
    id: "team-a",
    name: "Dragon Forge ",
    description: "Fire + strength + creation Legendary power brand",
    members: [
      { id: "a1", name: "Jessy", role: "digital executive", photo: jessyPhoto, linkedin: "https://www.linkedin.com/in/jessy-undefined-999852373/", twitter: "https://x.com/jessy_1210", instagram: " https://www.instagram.com/jess_y_1203/" },
      { id: "a2", name: "Vignesh", role: "digital executive", photo: vigneshPhoto, linkedin: "https://www.linkedin.com/in/vignesh-infomedia-37414a3a3/", instagram: "https://x.com/VIGNESHINF26604", twitter:"https://x.com/VIGNESHINF26604" },
      { id: "a3", name: "Prasana", role: "digital executive", photo: prasanaPhoto, linkedin: "https://www.linkedin.com/jobs/", twitter: "https://x.com/prasanna4966666" ,instagram :"https://www.instagram.com/prasa_nnafam/"},
      { id: "a4", name: "Dilipkumar", role: "digital executive", photo: dhileepkumarPhoto, linkedin: "https://www.linkedin.com/in/dhileep-kumar-b64b333a2/", instagram: "https://www.instagram.com/faminfomediadhileep/?hl=en", twitter:"https://x.com/DhileepKum4246"},
    ],
  },
  {
    id: "team-b",
    name: "DIGITAL PILOTS",
    description: "Strategy is our compass. Results are our destination.",
    members: [
      { id: "b1", name: "Hepsi Priya", role: "digital executive", photo: priyaPhoto, linkedin: " https://tinyurl.com/yc473hv2", twitter: "https://twitter.com/hepsi1999_s",instagram:"https://www.instagram.com/lulu_bobo99?igsh=MWQzZWR4cGE3Ymh3Mg==" },
      { id: "b2", name: "Karthiga", role: "digital executive", photo: karthigaPhoto, linkedin: "https://www.linkedin.com/feed/", instagram: "https://www.instagram.com/karthigamurugan_.official_",twitter:"https://x.com/home" },
      { id: "b3", name: "Keerthana", role: "digital executive", photo: keerthanaPhoto, linkedin: "https://www.linkedin.com/in/keerthana-keerthana-a7b0993a5/ ",instagram:"https://www.instagram.com/fam_177177/  ",twitter:"https://x.com/KEERTHANA150660" },
      { id: "b5", name: "Santhosh", role: "digital executive", photo: santhoshPhoto, linkedin: "https://www.linkedin.com/in/santhoshfaminfomedia-santhosh-1370b53a6/", instagram: "https://www.instagram.com/santhoshfaminfomedia/",twitter:"https://x.com/santhoshfa17493" },
    ],
  },
  {
    id: "team-c",
    name: "MONSTERS ",
    description: "Creative designers crafting stunning visuals and brand identities.",
    members: [
      { id: "c1", name: "Sharnitha", role: "digital executive", photo: sharnithaPhoto, linkedin: "www.linkedin.com/in/sharnitha-fam-8650b53a6", twitter: "https://x.com/Sharnitha_Fam", instagram: "https://www.instagram.com/sharnitha__fam_infomedia/" },
      { id: "c2", name: "Bharath", role: "digital executive", photo: bharathPhoto, linkedin: "#", instagram: "#" },
      { id: "c4", name: "Akilesh", role: "digital executive", photo: akileshPhoto, linkedin: "#", instagram: "#" },
      { id: "c5", name: "Hari", role: "digital executive", photo: hariPhoto, linkedin: "#", twitter: "#" },
    ],
  },
  {
    id: "team-d",
    name: "SALES LEGENDS ",
    description: "Legends don’t chase revenue — they command it",
    members: [
      { id: "d2", name: "Santhiya", role: "digital executive", photo: santhiyaPhoto, linkedin: "https://www.linkedin.com/in/santhiya-kumarasamy-8761a03a3/", instagram: "https://www.instagram.com/santhiyafam/", twitter:"https://x.com/santhiya72629" },
    ],
  },
  {
    id: "team-e",
    name: "Tech Panthers",
    description: "Silent minds. Deadly precision.",
    members: [
      { id: "e2", name: "Kathir", role: "digital executive", photo: kathirPhoto, linkedin: "#", instagram: "#" },
    ],
  },
  {
    id: "team-f",
    name: "DESIGN SUPER KINGS",
    description: "Operations team ensuring smooth delivery and client success.",
    members: [
      { id: "f2", name: "Gokul", role: "design executive", photo: memberF3Photo, linkedin: "#", instagram: "#" },
      { id: "f3", name: "Hema", role: "design executive", photo: memberF4Photo, linkedin: "#", twitter: "#" },
      { id: "f4", name: "Kavin", role: "design executive", photo: memberF7Photo, linkedin: "#", instagram: "#" },
      { id: "f7", name: "Dharashan", role: "design executive", photo: memberF2Photo, linkedin: "#", twitter: "#", instagram: "#" },
    ],
  },
];

const Team = () => {
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);

  const toggleTeam = (teamId: string) => {
    setExpandedTeam(expandedTeam === teamId ? null : teamId);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-secondary/20 to-accent/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Meet Our Team
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A talented group of professionals dedicated to your success. 
              Click on any team to meet the members.
            </p>
          </div>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="space-y-12 max-w-6xl mx-auto">
            {teamsData.map((team) => (
              <div key={team.id} className="space-y-6">
                {/* Team Header */}
                <div 
                  className="cursor-pointer group"
                  onClick={() => toggleTeam(team.id)}
                >
                  <Card className="bg-gray-800 hover:shadow-lg transition-all duration-300 border-gray-700">
                    <CardContent className="p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {team.name}
                      </h3>
                      <p className="text-gray-300 mb-2">{team.description}</p>
                      <p className="text-sm text-primary font-medium">
                        {expandedTeam === team.id ? "Click to collapse" : "Click to view members →"}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Expanded Members with Zoom Animation */}
                {expandedTeam === team.id && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {team.members.map((member, index) => (
                      <div 
                        key={member.id} 
                        className="animate-zoom-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <Card className="overflow-hidden bg-gray-800 hover:shadow-xl transition-all duration-500 transform hover:scale-105 border-gray-700">
                          <CardContent className="p-0">
                            {/* Member Photo */}
                            <div className="relative overflow-hidden">
                              <img 
                                src={member.photo} 
                                alt={member.name}
                                className="w-full h-56 object-cover object-top transition-transform duration-500 hover:scale-110"
                              />
                            </div>
                            
                            {/* Member Info */}
                            <div className="p-4 space-y-2 text-center">
                              <h4 className="font-semibold text-white text-lg">{member.name}</h4>
                              <p className="text-sm text-gray-400">{member.role}</p>
                              
                              {/* Social Links */}
                              <div className="flex justify-center gap-3 pt-2">
                                {member.linkedin && (
                                  <a 
                                    href={member.linkedin} 
                                    className="text-gray-400 hover:text-primary transition-colors"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Linkedin className="h-5 w-5" />
                                  </a>
                                )}
                                {member.twitter && (
                                  <a 
                                    href={member.twitter} 
                                    className="text-gray-400 hover:text-primary transition-colors"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Twitter className="h-5 w-5" />
                                  </a>
                                )}
                                {member.instagram && (
                                  <a 
                                    href={member.instagram} 
                                    className="text-gray-400 hover:text-primary transition-colors"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Instagram className="h-5 w-5" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
