"use client";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import { Box } from "@mui/material";
import { useMediaQuery } from "react-responsive";
export default function FusaTimeline() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const dateBoxStyles = {
    width: "200px",
    height: "35px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-8 text-white">
      <h2 className="mb-6 text-5xl font-bold">Nossa História</h2>

      <Timeline
        className="flex"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          "& .MuiTimelineItem-root": {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%"
          },
          "& .MuiTimelineSeparator-root": {
            margin: "0 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }
        }}
      >
        <TimelineItem>
          <TimelineOppositeContent
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center"
            }}
          >
            <Box sx={dateBoxStyles}>
              <div className="bg-bar font-sora w-[200px] rounded-full p-[7px] text-center text-[20px] text-white">
                Janeiro de 2021
              </div>
            </Box>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                width: "25px",
                height: "25px"
              }}
            />
            <TimelineConnector sx={{ bgcolor: "blue", minHeight: "60px" }} />
          </TimelineSeparator>
          <TimelineContent
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center"
            }}
          >
            <div style={{ width: "459px" }}>
              <h3 className="font-zendots mb-4 text-3xl font-bold">
                Uma ideia em <span className="text-bar">tom menor</span>
              </h3>
              <p>
                Em uma noite entre amigos, a ideia nasceu: e se existisse uma
                forma mais simples e bonita de encontrar eventos musicais?
              </p>
            </div>
          </TimelineContent>
        </TimelineItem>

        <TimelineItem>
          <TimelineOppositeContent
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center"
            }}
          >
            <div style={{ width: "459px" }}>
              <h3 className="font-zendots mb-4 text-3xl font-bold">
                Moldando o <span className="text-bar">som</span>
              </h3>
              <p>
                Esboçamos nossa identidade, testamos protótipos, erramos,
                afinamos. Cada detalhe da Fusa foi pensado como se compusesse
                uma melodia: com pausa, intenção e harmonia.
              </p>
            </div>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                width: "25px",
                height: "25px"
              }}
            />
            <TimelineConnector sx={{ bgcolor: "blue", minHeight: "60px" }} />
          </TimelineSeparator>
          <TimelineContent
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center"
            }}
          >
            <Box sx={dateBoxStyles}>
              <div className="bg-bar font-sora w-[200px] rounded-full p-[7px] text-center text-[20px] text-white">
                Fevereiro de 2022
              </div>
            </Box>
          </TimelineContent>
        </TimelineItem>

        <TimelineItem>
          <TimelineOppositeContent
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center"
            }}
          >
            <Box sx={dateBoxStyles}>
              <div className="bg-bar font-sora w-[200px] rounded-full p-[7px] text-center text-[20px] text-white">
                Junho de 2023
              </div>
            </Box>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                width: "25px",
                height: "25px"
              }}
            />
            <TimelineConnector sx={{ bgcolor: "blue", minHeight: "60px" }} />
          </TimelineSeparator>
          <TimelineContent
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center"
            }}
          >
            <div style={{ width: "459px" }}>
              <h3 className="font-zendots mb-4 text-3xl font-bold">
                O <span className="text-bar">show</span> começa
              </h3>
              <p>
                Lançamos a plataforma com eventos independentes e muito carinho.
                A recepção foi além do esperado — e percebemos que estávamos no
                compasso certo.
              </p>
            </div>
          </TimelineContent>
        </TimelineItem>

        <TimelineItem>
          <TimelineOppositeContent
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center"
            }}
          >
            <div style={{ width: "459px" }}>
              <h3 className="font-zendots mb-4 text-3xl font-bold">
                O <span className="text-bar">eco</span>
              </h3>
              <p>
                Artistas, produtores e públicos se uniram à nossa frequência. De
                eventos locais a grandes turnês, a Fusa começou a vibrar em mais
                lugares do que imaginávamos.
              </p>
            </div>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                width: "25px",
                height: "25px"
              }}
            />
            <TimelineConnector sx={{ bgcolor: "blue", minHeight: "60px" }} />
          </TimelineSeparator>
          <TimelineContent
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center"
            }}
          >
            <Box sx={dateBoxStyles}>
              <div className="bg-bar font-sora w-[200px] rounded-full p-[7px] text-center text-[20px] text-white">
                Janeiro de 2024
              </div>
            </Box>
          </TimelineContent>
        </TimelineItem>

        <TimelineItem>
          <TimelineOppositeContent
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center"
            }}
          >
            <Box sx={dateBoxStyles}>
              <div className="bg-bar font-sora w-[200px] rounded-full p-[7px] text-center text-[20px] text-white">
                Julho de 2025
              </div>
            </Box>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                width: "25px",
                height: "25px"
              }}
            />
            <TimelineConnector sx={{ bgcolor: "blue", minHeight: "60px" }} />
          </TimelineSeparator>

          <TimelineContent
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center"
            }}
          >
            <div style={{ width: "459px" }}>
              <h3 className="font-zendots mb-4 text-3xl font-bold">
                E <span className="text-bar">seguimos</span> em frente, onde
                houver <span className="text-bar">som</span>.
              </h3>
            </div>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
      <h2
        className={`font-zendots m-0 flex h-fit w-fit items-center justify-center p-0 font-bold ${isMobile ? "h-[92px] w-[394px] text-[113px]" : "text-[518px]"}`}
      >
        FUSA
      </h2>
    </div>
  );
}
