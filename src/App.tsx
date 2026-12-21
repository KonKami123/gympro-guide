import { MotionConfig } from 'motion/react'
import AppShell from './layout/AppShell'
import { useRoute, type Route } from './lib/router'
import { DataProvider } from './state/data'
import { PrefsProvider } from './state/prefs'
import BodyView from './views/BodyView'
import ExerciseView from './views/ExerciseView'
import ExercisesView from './views/ExercisesView'
import RoutineView from './views/RoutineView'

function View({ route }: { route: Route }) {
  switch (route.name) {
    case 'body':
      return <BodyView />
    case 'exercises':
      return <ExercisesView region={route.region} />
    case 'routine':
      return <RoutineView />
    case 'exercise':
      return <ExerciseView key={route.id} id={route.id} />
  }
}

export default function App() {
  const route = useRoute()
  return (
    <MotionConfig reducedMotion="user">
      <PrefsProvider>
        <DataProvider>
          <AppShell route={route}>
            <View route={route} />
          </AppShell>
        </DataProvider>
      </PrefsProvider>
    </MotionConfig>
  )
}
