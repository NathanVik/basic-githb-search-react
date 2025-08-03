import { useState } from 'react'
import Button from '@mui/material/Button'
import { Container } from '@mui/material'
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';

function App() {
  const [searchString, setSearchString] = useState('')
  const [rows, setRows] = useState<Data[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pages, setPages] = useState(1);

interface Data {
  id: number;
  name: string;
  html_url: string;
  size: number;
  created_at: string;
}

async function getGitResults() {
  const response = await fetch(`https://api.github.com/search/repositories?q=${searchString}`);
  const data = await response.json();
  if (data.items) {
    setCurrentPage(1); //
    setPages(Math.ceil(data.total_count / 30)); 
    setRows(data.items.map((item: Data) => ({
      id: item.id,
      name: item.name,
      html_url: item.html_url,
      size: item.size,
      created_at: item.created_at
    })));
  } else {
    setRows([] as Data[]);
  }
}
async function getPage(page: number) {
  const response = await fetch(`https://api.github.com/search/repositories?q=${searchString}&page=${page}`);
  const data = await response.json();
  setCurrentPage(page);
  if (data.items) {
    setRows(data.items.map((item: Data) => ({
      id: item.id,
      name: item.name,
      html_url: item.html_url,
      size: item.size,
      created_at: item.created_at
    })));
  } else {
    setRows([] as Data[]);
  }
}

  return (
    <>
    <Container sx={{ textAlign: 'center', marginTop: '20px' }}>
      <h1>Basic GitHub Repository Search</h1>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <TextField label="Search" variant="outlined" fullWidth value={searchString} onChange={(e) => setSearchString(e.target.value)} /><Button variant="contained" color="primary" sx={{ marginLeft: '10px' }} onClick={getGitResults}>Submit</Button>
      </div>

      <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow>
            <TableCell>Repo ID</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">URL</TableCell>
            <TableCell align="right">Size</TableCell>
            <TableCell align="right">Created</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="right">{row.id}</TableCell>
              <TableCell component="th" scope="row">{row.name}</TableCell>
              <TableCell align="right"><a href={row.html_url} target="_blank">{row.html_url}</a></TableCell>
              <TableCell align="right">{row.size}</TableCell>
              <TableCell align="right">{row.created_at}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
      <Button variant='contained' onClick={() => getPage(1)} disabled={currentPage === 1}>First Page</Button>
      <Button variant='contained' onClick={() => getPage(currentPage - 1)} disabled={currentPage <= 1}>Previous Page</Button>
      {currentPage} of {pages}
      <Button variant='contained' onClick={() => getPage(currentPage + 1)}>Next Page</Button>
      <Button variant='contained' onClick={() => getPage(pages)} disabled={currentPage === pages}>Last Page</Button>
    </div>
    </Container>
    </>
  )
}

export default App
