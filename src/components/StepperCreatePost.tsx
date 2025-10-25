"use client"

import * as React from 'react'
import { styled } from '@mui/material/styles'
import Stack from '@mui/material/Stack'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Check from '@mui/icons-material/Check'
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector'
import { StepIconProps } from '@mui/material/StepIcon'
import { useCreatePost } from '@/context/useCreatePostContext'
import { CreatePostStepsType } from '@/interfaces/interfaces'
import TravelExploreIcon from '@mui/icons-material/TravelExplore'
import PlaceIcon from '@mui/icons-material/Place'
import ImageIcon from '@mui/icons-material/Image'
import NoteIcon from '@mui/icons-material/Note'
import PreviewIcon from '@mui/icons-material/Preview'

// ---------- Connector ----------
const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: '#eaeaf0',
    borderTopWidth: 3,
    borderRadius: 1,
  },
}))

// ---------- Step Icon ----------
const QontoStepIconRoot = styled('div')<{ ownerState: { active?: boolean } }>(
  ({ theme }) => ({
    color: '#eaeaf0',
    display: 'flex',
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    '& .QontoStepIcon-completedIcon': {
      color: '#784af4',
      zIndex: 1,
      fontSize: 18,
    },
    ...theme.applyStyles('dark', {
      color: theme.palette.grey[700],
    }),
    variants: [
      {
        props: ({ ownerState }) => ownerState.active,
        style: {
          color: '#784af4',
        },
      },
    ],
  })
)

function QontoStepIcon(props: StepIconProps & { iconComponent?: React.ReactNode }) {
  const { active, completed, iconComponent } = props

  return (
    <QontoStepIconRoot ownerState={{ active }}>
      {completed ? <Check className="QontoStepIcon-completedIcon" /> : iconComponent || <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'currentColor' }} />}
    </QontoStepIconRoot>
  )
}


const stepDetails: Record<CreatePostStepsType, { label: string, icon: React.ReactNode }> = {
  trip_type: { label: 'Trip type', icon: <TravelExploreIcon fontSize="small" /> },
  place_info: { label: 'Place info', icon: <PlaceIcon fontSize="small" /> },
  upload_images: { label: 'Upload images', icon: <ImageIcon fontSize="small" /> },
  add_note: { label: 'Add note', icon: <NoteIcon fontSize="small" /> },
  preview: { label: 'Preview', icon: <PreviewIcon fontSize="small" /> },
}


const getSteps = (beenThere: boolean): CreatePostStepsType[] => {
  if (beenThere) {
    return ['trip_type', 'place_info', 'upload_images', 'add_note', 'preview']
  } else {
    return ['trip_type', 'place_info', 'preview']
  }
}

const getActiveStep = (step: CreatePostStepsType, steps: readonly CreatePostStepsType[]) => {
  return steps.indexOf(step)
}

export default function StepperCreatePost() {
  const { step, newPlaceData } = useCreatePost()

  const steps = getSteps(newPlaceData.beenThere)
  const activeStep = getActiveStep(step, steps)

  return (
    <Stack sx={{ width: '100%' }} spacing={4}>
      <Stepper alternativeLabel activeStep={activeStep} connector={<QontoConnector />}>
        {steps.map((stepKey) => (
          <Step key={stepKey}>
            <StepLabel StepIconComponent={(props) => <QontoStepIcon {...props} iconComponent={stepDetails[stepKey].icon} />}>
              {stepDetails[stepKey].label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Stack>
  )
}