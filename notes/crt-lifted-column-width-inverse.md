# A lifted-column inverse with short actual chords on one orientation

Retain the true CRT graphs and parameters of the [magnetic eight-cycle inverse](math-residual-1129/notes/crt-magnetic-eight-cycle-inverse.md). Write $P\asymp n^{1-\kappa}$, $R=pq$, $D\asymp M/R$, and $\Delta_0=n^{\kappa+4\delta}$ times a large fixed constant bounding the original graph degrees. Define $d(x)$ by $x=q i(r)+p j(s)+R d(x)$. All implied constants can depend on the fixed exponents.

Let $B\ge1$ be an integer with $B\le \Delta_0$; for example $B\asymp n^b$ with $b<(3\kappa-1)/3$ and sufficiently small $\delta$ in terms of the strict gap. Then for the same positive proportion of good prime pairs there are
\[
  \gg n^{6\kappa-14\delta}B^{-4}
\]
genuine eight-root exact cubic-zero configurations (a simple eight-cycle, or two distinct squares meeting in exactly one original vertex), all of whose four paired steps through a $q$-column in their cyclic ordering have **actual length** $O(M/B)$. The statement is for the extracted subfamily, not a claim that a typical original cycle has such short steps.

## 1. Split columns without deleting any actual edges

For each original $q$-column divide its actual edges by successive intervals of $d$-width $O(1+D/B)$, covering the global $d$-range with $O(B)$ bins. Inside a bin subdivide again into groups of at most $m=\lceil \Delta_0/B\rceil$ edges. Treat each nonempty group as a separate lifted column. Leave the $p$-rows unchanged. Each actual root has exactly one lifted edge, and there are at most $O(PB+n/m)=O(PB)$ lifted columns. Degrees on the two sides are at most $\Delta_0$ and $m\ll\Delta_0/B$.

Two edges meeting at a lifted column have the same original residue $j$ and lie in a common $d$ bin. Hence their actual difference is
\[
 q(i-i')+R(d-d')=O(R(1+D/B))=O(M/B)
\]
since $|i-i'|\le p$ and $B\le\Delta_0\ll D$.

For the lifted magnetic matrix $U_\alpha$ the scalar sum of its entries is unchanged. Thus on the original high phase set its top singular value is $\gg n^{\kappa-\delta}/\sqrt B$, by testing all-ones vectors and using the lifted matrix dimensions. Gauge-invariance of the singular values under shifts of $\alpha$ by $1/R$ is unchanged: multiple copies of a column carry the same residue gauge. The previously verified fourth-moment alias bound for that same $A$ still supplies the amplified phase measure $\gg n^{-2\kappa-6\delta}$.

## 2. The nonreal magnetic error sees the product of the two degrees

Use the finite Ihara--Bass pencil from the original note, on the lifted graph. The existence of a real eigenvalue $\lambda\ge s/2$ from large magnetic singular value $s$ follows by the same real Hermitian-pencil continuity proof, since $s\gg\sqrt{\Delta_0}$ in the claimed parameter regime.

For the error, a pencil kernel vector has row part $u$ and column part $v$. Put $X=\|u\|^2$, $Y=\|v\|^2$, $A_u=\langle(\mathcal D_{\rm row}-I)u,u\rangle$, $A_v=\langle(\mathcal D_{\rm col}-I)v,v\rangle$. The equations of the pencil give
\[
 \lambda X+A_u/\lambda=\langle U_\alpha v,u\rangle,\qquad
 \lambda Y+A_v/\lambda=\overline{\langle U_\alpha v,u\rangle}.
\]
If $\lambda=\rho e^{i\theta}$ is neither real nor purely imaginary, comparison of coefficients of $e^{i\theta}$ and $e^{-i\theta}$ (independent over $\mathbb R$ in this case) yields $\rho^2Y=A_u$ and $\rho^2 X=A_v$. Both $X,Y>0$: otherwise the remaining equation is a diagonal equation forcing $\lambda^2$ real. Hence $\rho^4\le\Delta_0 m$. Real and purely imaginary eigenvalues have nonnegative eighth powers. There are at most twice the total vertex count of remaining eigenvalues by the determinant identity. Consequently the possible negative contribution to $\operatorname{tr}\mathcal B^8$ is
\[
 O(PB(\Delta_0 m)^2)=O(P\Delta_0^4/B)
\]
uniformly in $\alpha$, while on the amplified high phase set the positive contribution is $\gg n^{8\kappa-8\delta}/B^4$. Integrating in $\alpha$ gives a true exact zero score count
\[
 \gg n^{6\kappa-14\delta}/B^4-O(P\Delta_0^4/B).
\]

## 3. The same degree gain survives pruning on the original graph

Any lifted cyclically nonbacktracking walk projects to a cyclically nonbacktracking walk on the original graph: reversing an original actual edge means reversing its unique lift. Its original eight-walk is classified exactly as in the original note. The projected identical-square case is at most $O_\eta(M^\eta P\Delta_0^2)$, which is absorbed by $O_\eta(M^\eta P\Delta_0^4/B)$.

Consider two nonidentical projected squares sharing at least two original vertices. Retain the whole first square. At least one of its two $q$-transitions occurs genuinely consecutively in the lifted walk; only the closing seam of the projected square segment might not meet at the same column copy. Choose such a transition in $O(1)$ ways. Choose one of its actual edges ($O(P\Delta_0)$), the other through that lifted column (at most $m$), and the other column of the first square through its known row (at most $\Delta_0$). The last edge is determined by original CRT simplicity, so this costs $O(P\Delta_0^2m)$.

Remove an exclusive degree-two vertex from the second square, which exists since the squares are nonidentical and not on the same four vertices. After retaining the entire first square, at most one more vertex of the remaining connected graph needs to be chosen, costing at most $\Delta_0$. The two unknown actual root edges incident with the removed vertex have opposite signs and their cubic difference is fixed by the exact score. It is nonzero because they are two distinct actual edges. The nonzero two-cube divisor bound completes this shape at cost $O_\eta(M^\eta P\Delta_0^3 m)=O_\eta(M^\eta P\Delta_0^4/B)$.

The desired distinct-root shapes therefore survive if $B^3\le n^{3\kappa-1-30\delta-\varepsilon}$ for a fixed $\varepsilon>0$, absorbing the auxiliary divisor factor by shrinking its exponent. The same lift constraints still apply to their actual cyclic ordering projected to the original graph. This proves the assertion.

## Scope

This is a true local width constraint on four actual adjacent pairs, stronger than a narrow interval for the total quotient sum. It does not mean that all eight edges have the same $d$ bin, or that the actual $d$ field has global vertex potentials. Centering $d$ within its lifted column bin leaves a nonseparable residual coordinate of height $D/B$. The independent quotient-phase budget is still insufficient to set its sum exactly: after losing $B^{-4}$ in the signal and $B^{-1}$ in the error, the remaining exponent margin is $3\kappa-1-3b$, smaller than the residual height exponent $2\kappa-b$. Thus this extraction alone does not silently pin a rank-two tensor.
