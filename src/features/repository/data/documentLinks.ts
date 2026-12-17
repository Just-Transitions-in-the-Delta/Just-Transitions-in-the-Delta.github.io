// Where the repository's files are kept, and what their buttons say.
//
// The home for files is the project's public Box folder. A Box link opens the file's preview
// page, which has its own Download button, so its button says "View". To add one: upload it to
// Box, open it from the shared folder, and pass `onBox` the number that ends its address
// (.../file/<number>). Uploading a new version in Box keeps the number; deleting the file and
// uploading it again does not.

export interface DocumentLink {
  label: string
  kind: 'view' | 'download'
  /** Left out when there is no public file: the button shows greyed. */
  href?: string
}

/** The shared folder, "Just Transitions in the Delta Website Resources". */
const BOX_FOLDER = 'https://ucdavis.app.box.com/s/nhxlwbn847rx0ogcww6za9bu532n21r4'

/** A folder inside the shared folder, opened by the number that ends its Box address. */
export const boxFolder = (folderId: string) => `${BOX_FOLDER}/folder/${folderId}`

export const onBox = (fileId: string, label = 'View'): DocumentLink => ({
  label,
  kind: 'view',
  href: `${BOX_FOLDER}/file/${fileId}`,
})
