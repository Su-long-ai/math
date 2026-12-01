# A09 checkpoint — Mellin expansion reaches an exact physical chirp

For \(\phi(u)=3au^2+2bu\) and a physical chord \((y+j,y)\), put
\[
G_j^{r,s}(y)=r\phi(y+j)+s\phi(y).
\]
Then
\[
G_j^{r,s}(y)-G_k^{r,s}(y)
=
r(j-k)(6ay+3a(j+k)+2b).
\]
Hence for every good prime, \(r\ne0\), and \(j\ne k\),
\[
\sum_{y\in\mathbf F_p}
e_p(G_j^{r,s}(y)-G_k^{r,s}(y))=0.
\]

So the dual-hyperbola Mellin-to-Gauss expansion lands exactly on a complete
orthogonal physical chirp family.

The score-row normalization also satisfies the exact contraction
\[
\sum_g N_g^{-1}\left|\sum_{e\in E_g}z_e\right|^2
\le\sum_e|z_e|^2.
\]

The remaining difficulty is solely the coupling of two physical row factors
\(N_g^{-1}L_gL_{-g}\) with edge weights depending jointly on gap and endpoint.
A scalar arbitrary-set Kloosterman theorem still does not see this.

**Next:** expand the actual \(g,h\) cross term before absolute values. In
parallel test the arithmetic bypass
\(p\mid t,\ p\mid(W-W')\Rightarrow p\mid\gcd(t,W-W')\)
against A02's natural-coordinate identities.
