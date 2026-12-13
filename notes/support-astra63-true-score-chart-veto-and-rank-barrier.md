# A bounded-volume congruence chart for one true score fold would exclude the low-fold model

**Conditional receiver, followed by a limitation of structure extraction.**
Let \(f\in\mathbb Z[X]\) be a fixed cubic, let \(A\subset[-n^{C_0},n^{C_0}]\)
have \(n\) genuine roots, and put \(S=f(A)\). Thus \(|S|\ge n/3\).
Suppose \(|jS|\le n^{2+o(1)}\) for every fixed \(j\). The conclusion below
uses the actual elements of \(kS\), not synthetic roots or a score modulo
a different modulus. It supplies no chart for arbitrary such \(S\).

## 1. Transfer a chart on a true score fold back to true single scores

Fix \(k\) and a prime \(p=n^{\beta+o(1)}\) with \(\beta>0\) fixed.
Choose a fixed word length \(D\) sufficient for the signed balanced base-\(p\)
digits \(\mathcal D_p(z)\) of all actual scores in \(jS\) for \(j\le k+1\).
Write bars for coordinate reduction modulo \(p\). Let
\[
 \mathscr P=v+\sum_{i=1}^{r} v_i[0,U_i-1]\subset\mathbb F_p^D,
 \qquad W=\prod_i U_i,
\]
where the rank may grow but \(r\log(2+r)=o(\log n)\); no distinctness of
modular sums is required. If
\[
 \mathscr C=\{y\in kS:\overline{\mathcal D_p(y)}\in\mathscr P\},
\]
then
\[
                   |\mathscr C|\le n^{1+o(1)}W^{1/3}.                \tag{1}
\]
In particular no list of \(n^{o(1)}\) such charts of nominal volume at most
\(n^{3-\eta}\), \(\eta>0\) fixed, can contain a full-exponent fraction of
\(kS\) when \(|kS|=n^{2+o(1)}\).

Indeed by averaging the actual pairs \((y,s)\in\mathscr C\times S\)
over \(w=y+s\), one fixed *integer* \(w\in(k+1)S\) has at least
\(|\mathscr C||S|/|(k+1)S|\) different scores \(s=w-y\). The balanced digit
subtraction has only \(O_D(1)\) possible carry strings: column by column
the Euclidean quotients stay bounded, since the input and output digits
are centered representatives. Retain one whole string. Then
\(\overline{\mathcal D_p(s)}=\overline{\mathcal D_p(w)}-
\overline{\mathcal D_p(y)}+c\) for a fixed \(c\in\mathbb F_p^D\).
The corresponding true scores \(s\) thus lie in the same modular box up
to translation and sign. No complete grid of true root addresses is used.

To pay this box, use the **address lattice**, not a Fourier inverse
in characteristic \(p\). Write \(T\) for the matrix of its vectors
and \(d\) for a canonical integer digit word. Attach to each score
one true pair of addresses \((d,t)\) with
\[
               d-Tt\equiv v\pmod p,\qquad 0\le t_i<U_i .
\]
Differences of addresses are in the lattice
\(\Gamma=\{(d,t)\in\mathbb Z^{D+r}:d-Tt\equiv0\bmod p\}\).
All addresses lie in a translate of the symmetric box \(C\) with digit
half-width \(p/2\) and address half-widths \((U_i-1)/2\).
Drop any \(U_i=1\) axes. For any lattice address \(t\) in \(C\) there
are at most \(2^D\) digit representatives in \(C\), so
\[
        |\pi(\Gamma\cap C)|\le 2^D W,\qquad
                         \pi(d,t)=\sum_{j=0}^{D-1}d_jp^j.
\]
In particular \(\pi\) gives the **actual integer score** on the selected
addresses, and every \(\pi\)-value on the lattice is an integer.
Apply the [physical dual-sieve occupancy theorem](https://github.com/Su-long-ai/math/blob/7ed86bd7/checkpoints/original-physical-dual-sieve-near-log-rank.md)
in dimension at most \(D+r\) to at least one genuine root per retained
score. Its loss is \(n^{o(1)}\) at the stated rank and height. This
proves (1), including nonproper modular parameterizations.

For example, in the \(k_0\)-tap score-digit model with
\(p=n^{2/k_0+o(1)}\) and \(|2S|=n^{2+o(1)}\), every affine \(r\)-flat
contains at most
\[
                        n^{1+2r/(3k_0)+o(1)}
\]
of the genuine pair-score words. Every \(r<3k_0/2\) is therefore
power-small. This concerns the **score** words in \(2S\), not the
separate raw-word energy or raw-flat bound. At no step is a congruence
collision assumed to be an integer equality.

## 2. Even a sublogarithmic-rank chart does not follow from cardinal low growth alone

Here is an artificial arithmetic set, not an example of genuine cubics.
Let \(L=\max(3,\lfloor\log\log n\rfloor)\), put
\(r=\lfloor 2\log n/\log L\rfloor\) and \(B=L^2\). Use
\[
     Y=\left\{\sum_{i=0}^{r-1} a_iB^i:0\le a_i<L\right\}.
\]
It has size \(n^{2+o(1)}\), polynomial height \(n^{4+o(1)}\), and
\(|jY|=n^{2+o(1)}\) for each fixed \(j\), by no-carry digitwise summation.
Yet any subset \(Y_0\subset Y\) of size \(n^{2-o(1)}\) satisfies, with the
**growing** integer \(J=\lfloor B/(2L)\rfloor=n^{o(1)}\),
\[
                          |JY_0|\ge n^{4-o(1)}.                     \tag{2}
\]

For a proof, transport \(Y_0\) to its digit subset \(D_0\subset[0,L-1]^r\).
Down-compress one coordinate at a time by replacing its fibres by initial
intervals of equal size. This does not increase the cardinality of the
\(J\)-fold integer vector sumset. In fact the sum of initial intervals
in any fixed list of fibres is an initial interval of length the sum of the
lengths minus \(J-1\); the original sum of those fibres has at least that
length in cardinality. Taking the union over lists with common projected
sum leaves the compressed fibre inside an initial interval of the
original sum fibre size. Compressing another coordinate preserves
previous downward closure by the nesting of the corresponding fibres,
so we obtain a genuine downset \(D_*\) of unchanged size.

For a uniform \(u\in[0,L-1]\), \(\mathbb E(u+1)^{-1/2}\le2/\sqrt L\).
Consequently the fraction of the whole product on which
\(\prod_i(u_i+1)<L^{(1-\epsilon)r}\) is at most
\((2L^{-\epsilon/2})^r\) for every fixed \(\epsilon>0\). The full-exponent
downset therefore contains a point with
\(\prod_i(u_i+1)\ge L^{(1-o(1))r}\), and contains its lower box.
At least \((1-o(1))r\) coordinates of that box have \(u_i\ge1\).
The dilated box in \(JD_*\) has
\(\prod_i(Ju_i+1)\ge J^{(1-o(1))r}L^{(1-o(1))r}=n^{4-o(1)}\)
points (use \(Ju_i+1\ge (J/2)(u_i+1)\) for \(u_i\ge1\)).
All genuine \(J\)-fold sums of the original digit vectors have digits
at most \(J(L-1)<B\), so integer evaluation remains injective.
Compression then proves (2).

In particular \(Y_0\) cannot lie in a genuine generalized progression
of cardinality at most \(n^{3+o(1)}\) and rank
\(d=o(\log n/\log\log\log n)\): tiling the expanded index box gives
\(|J P|\le O(J)^d|P|\) even if the presentation is not proper, and
\(d\log J=o(\log n)\). The same obstruction holds for modular digit
progressions of this rank and nominal volume at most \(n^{3+o(1)}\),
at any \(p=n^{\beta+o(1)}\), \(\beta>0\) fixed. This covers in
particular **all ranks to which the current occupancy theorem in
§1 gives a subpower loss**.
For clarity this last fact does not invoke cubic occupancy. Use the
joint congruence address in §1. Under \(J\)-fold addition the congruence
is still fixed, with the affine offset multiplied by \(J\).
The parameter box widens by \(J\), giving at most \((J+1)^d W\)
integer address vectors. For each fixed one there are only
\(O_D((J+1)^D)\) lifts in the digit box widened by \(J\).
Thus there are at most \(O_D((J+1)^{D+d}W)\) different integer
readings, whether or not the modular parameterization was proper.
This contradicts (2) within the stated rank range.

**Unresolved input.** The original low-fold problem concerns
\(Y=kf(A)\), not these arbitrary integer stocks. An extraction must
use the true cubic condition or permit genuinely growing-rank
charts and overcome their effect on occupancy. Low cardinal growth
alone cannot justify replacing the actual score support by a
low-rank affine chart. The unrestricted \(n^5\) eighth moment
is not proved by this receiver.
