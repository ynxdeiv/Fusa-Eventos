"use client";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import { Box } from "@mui/material";

export default function FusaTimeline() {
  const dateBoxStyles = {
    maxWidth: "250px",
    height: "35px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 px-1 py-8 text-white sm:px-5">
      <h2 className="mb-6 text-[2rem] font-bold sm:text-5xl">Nossa História</h2>

      <Timeline
        className="flex"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          padding: "0px",
          "& .MuiTimelineItem-root": {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
          },
          "& .MuiTimelineSeparator-root": {
            margin: "0 10px",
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
              <div className="bg-bar font-sora rounded-full p-[7px] text-center text-xs font-semibold text-white sm:text-xl">
                Janeiro de 2021
              </div>
            </Box>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                maxWidth: "25px",
                maxHeight: "25px"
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
            <div style={{ maxWidth: "420px" }}>
              <h3 className="font-zendots mb-4 text-lg font-bold sm:text-3xl">
                Uma ideia em <span className="text-bar">tom menor</span>
              </h3>
              <p className="text-xs sm:text-base">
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
            <div style={{ maxWidth: "420px" }}>
              <h3 className="font-zendots mb-4 text-lg font-bold sm:text-3xl">
                Moldando o <span className="text-bar">som</span>
              </h3>
              <p className="text-xs sm:text-base">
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
                maxWidth: "25px",
                maxHeight: "25px"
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
              <div className="bg-bar font-sora rounded-full p-[7px] text-center text-xs font-semibold text-white sm:text-xl">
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
              <div className="bg-bar font-sora rounded-full p-[7px] text-center text-xs font-semibold text-white sm:text-xl">
                Junho de 2023
              </div>
            </Box>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                maxWidth: "25px",
                maxHeight: "25px"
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
            <div style={{ maxWidth: "420px" }}>
              <h3 className="font-zendots mb-4 text-lg font-bold sm:text-3xl">
                O <span className="text-bar">show</span> começa
              </h3>
              <p className="text-xs sm:text-base">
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
            <div style={{ maxWidth: "420px" }}>
              <h3 className="font-zendots mb-4 text-lg font-bold sm:text-3xl">
                O <span className="text-bar">eco</span>
              </h3>
              <p className="text-xs sm:text-base">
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
                maxWidth: "25px",
                maxHheight: "25px"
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
              <div className="bg-bar font-sora rounded-full p-[7px] text-center text-xs font-semibold text-white sm:text-xl">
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
              <div className="bg-bar font-sora rounded-full p-[7px] text-center text-xs font-semibold text-white sm:text-xl">
                Julho de 2025
              </div>
            </Box>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot
              sx={{
                bgcolor: "white",
                border: "5px solid blue",
                maxWidth: "25px",
                maxHeight: "25px"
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
            <div style={{ maxWidth: "420px" }}>
              <h3 className="font-zendots mb-4 text-lg font-bold sm:text-3xl">
                E <span className="text-bar">seguimos</span> em frente, onde
                houver <span className="text-bar">som</span>.
              </h3>
            </div>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    </div>
  );
}
