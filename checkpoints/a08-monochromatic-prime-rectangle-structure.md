# A08 checkpoint: a full first-prime mark is a matching, but one prime still supports nondegenerate rectangles

**Status: PROVED classification / obstruction.**

For a \(p\)-marked root-pair edge
\[
(U=(x,w),V=(y,z)),
\]
the scalar divisibility is
\[
P(x)+P(w)\equiv P(y)+P(z)\pmod p.
\]
Hence every connected \(p\)-colored component synchronizes the same-sign
pair-score potential
\[
\Sigma_P(W).
\]

If the edge chord-score residue is
\[
r=P(x)-P(y)=P(z)-P(w),
\]
then on a \(p\)-monochromatic rectangle
\[
r_{ij}=P(x_i)-P(y_j),
\]
so
\[
\boxed{r_{00}-r_{01}-r_{10}+r_{11}=0\pmod p.}
\]

After the main first-prime score-collision deletion, retained \(P\)-values are
injective modulo \(p\).  Therefore fixing \(U\) and the full mark \((p,r)\)
uniquely determines \(V\), and conversely:
\[
\boxed{G_{p,r}\text{ is a matching}.}
\]
So no common-neighbor two-path or C4 can live inside one full \((p,r)\) row.

Nevertheless \(p\) alone can support a fully generic nondegenerate rectangle.
At \(p=101\), the pair vertices
\[
U_0=(101,1),\ U_1=(2,93),\
V_0=(3,18),\ V_1=(4,51)
\]
give four generic \(101\)-marked edges with chord-score matrix
\[
\begin{pmatrix}74&37\\82&45\end{pmatrix},
\]
all four entries distinct and satisfying the forced parallelogram identity.

The same rectangle has
\[
\mathcal D=-16490\ne0,\qquad
\Delta_\square R=-192620\ne0,
\]
and shifted-A03 parameter
\[
\xi=4647\not\equiv0\pmod{101}.
\]

Thus repeated prime color does **not** force any known degenerate branch.
The only sharp local structure is potential synchronization plus the
\(r\)-parallelogram, while each full \((p,r)\) class is a matching.

**Strongest surviving replacement:** a colored rectangle proof must mix many
\(r\)-matching rows inside one prime and exploit their signed distribution.
There is no monochromatic-\((p,r)\) rectangle to find.

Proof:
[notes/a08-monochromatic-prime-rectangle-structure.md](../notes/a08-monochromatic-prime-rectangle-structure.md)

Regression:
[experiments/a08_monochromatic_prime_rectangle.py](../experiments/a08_monochromatic_prime_rectangle.py)

**NEXT:** quantify occupied \(r\)-support and additive energy inside one dense
\(p\)-colored pair-score component.
