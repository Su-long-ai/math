# A mixed-sign auxiliary-grid obstruction on actual classical minor arcs

This strengthens the genuine one-prime example in the
[off-native grid transfer](large-q-hexagon-off-native-grid-transfer.md#3-one-genuine-auxiliary-grid-obstruction-with-many-true-labels).
At one auxiliary prime \(r\asymp n^2\), a genuine translated
grid has large positive/absolute sampled mass even after
excluding the standard classical rational arcs and requiring
both signs among the three true long \(q\)-contacts.
There is no claim about the full signed sample, its exact
scalar zero coefficient, or a many-\(r\) obstruction.

Use the same pure-cube score-bin preimage \(A_I\subset[1,r]\)
where \(r\equiv2\bmod3\) is prime and \(n=\lfloor\sqrt r\rfloor\).
A single bin is good for \(1-o(1)\) of the genuine \(p,q\)
pairs, with the same \(p,q,pq\) lightness and depth-two
counts as in that example. For the argument below ask for the
short-gap edge bound at **two** sizes \(r/L^{C_0}\) and
\(r/L^{C_1}\), where \(L=\log(2n)\), \(C_0=20\),
and \(C_1>4C_0+30\) is fixed. The same elementary bin
Markov and averaging proof gives both, since this adds only
two tests. At size \(r/L^C\) that bound is
\(O(n^2/(qL^{C-1}))\) at each good pair.

Let \(\mathcal M\) be the fixed classical mask, for instance
the exact reduced rational arcs of denominator
\(L_0\le n^{3-\rho}\) from the real signed cut, with
fixed \(\rho>0\). Only \(|\mathcal M|=o(1)\) is used here:
the mask is chosen before the translating phase.
Consider the \(J=\lfloor c r/n\rfloor\asymp n\)
numerators \(1\le j\le J\) with sufficiently small fixed
\(c>0\). Averaging \(\theta\) uniformly on the real torus,
the number of \(\theta+j/r\) in \(\mathcal M\) has mean
\(J|\mathcal M|=o(n)\). Choose one real \(\theta\)
with only \(o(n)\) such hits. Partition
\(\theta x^3\bmod1\), for \(x\in A_I\), into a
fixed finite number of short angular intervals, and keep
one largest actual sector. This retains \(\gg n\) roots,
not a shrinking factor, while every genuine phase in
that sector is within a small fixed angle of its center.
All the prior upper bounds on actual cell sizes and bad
edges persist under this subset and the \(p,q,pq\)-light
trims. At each good \(p,q\), the retained root size is
still \(\gg n\).

## Force both signs in the actual raw cycles

At any good label pair, there are \(\gg n^2/q\) actual
ordered nonzero \(q\)-matches by Cauchy over the \(q\)-rows.
Only \(o(n^2/q)\) of them have gap at most \(r/L^{C_0}\).
Average a physical threshold \(t\) in \([1,r]\);
each increasing long pair straddles \(t\) with probability
at least \(L^{-C_0}\) up to a fixed constant. Hence for
some \(t\), at least \(W_{HL}\gg n^2/(qL^{C_0})\)
true \(q\)-edges go from the high set \(H\) above the
threshold to the low set \(L'\) below it.
Discard high roots in \(p\)-rows with fewer than
\(n/(pL^{C_0+4})\) high roots. These are at most
\(n/L^{C_0+4}\) actual roots. The \(q\)-light cap
\(O(L^2n/q)\) shows that this deletes
\(o(W_{HL})\) actual cross edges. Here the threshold
and subsequent weights may depend on the real pair
\(p,q\); the original sector is still one actual input.

Let \(U_H,U_{L'}\) be the two genuine \(p\times q\)
cell population matrices and set
\[
        B=U_H U_{L'}^t,\qquad C_H=U_HU_H^t.
\]
The cyclic row count with first contact \(H\to L'\),
second \(L'\to H\), and third \(H\to H\) is
\[
        \operatorname{tr}(B B^t C_H)=\|U_H^t B\|_F^2 .
\]
It automatically includes one true positive and one true
negative ordinary gap; they are also opposite signs as
cubic scores on the positive tail. The sum of entries
of \(U_H^t B\) is at least
\(nW_{HL}/(pL^{C_0+4})\), by the surviving high
population in every nonempty row of \(B\). Cauchy
over its \(pq\) entries yields a true raw lower
\[
          \gg n^6/(p^3q^3 L^{4C_0+8}).                  \tag{1}
\]
This does not assume independently randomized residue
populations inside the high and low pieces.

Now remove actual gaps shorter than \(r/L^{C_1}\), all
diagonal or depth-two contacts, critical/repeated
derivatives, and repeated \(p\)-rows if desired.
As in the earlier raw row bound, an edge bank of mass
\(Z\) costs \(O(p(L^4 n^2/(p^2q))^2 Z)\).
The short-gap choice \(C_1\) makes this \(o((1))\).
Diagonal/depth-two masses \(O(n+L n^2/q^2)\) and the
derivative and \(p\)-row repeats cost powers relative
to the full scale, hence also \(o((1))\).
Distinct regular \(q\)-derivatives give distinct actual
\(q\)-rows, and within a contact its gap is nonzero;
all six actual roots are distinct. Thus (1) survives
with three long exact-depth-one contacts and genuinely
mixed signs.

## Coherence at genuine shifted minor sample points

For each selected term, its signed real phase at
\(\theta+j/r\), \(1\le j\le J\), is the combination of
the six angles in the common fixed-small \(\theta\)-sector
and the six short-bin residues in \(I\).
The common centers cancel in both parts. The first signed
angle is uniformly small by the sector width; the second
has size \(O(j n/r)\) turns. With the indicated fixed
small widths their real part is bounded below uniformly.
The CRT spacing argument in the earlier example, uniform
in the relative real shift, removes only \(o(n)\) of these
sample points for every genuine \(p,q\) pair under the
controlled native masks. Here \(\delta<1/2\) suffices as
there. The fixed classical mask already removes only
\(o(n)\) of the same sample points by the choice of
\(\theta\).

Sum (1) across true label pairs and across the remaining
coherent samples, normalized by \(r\). The positive-part
sample contribution outside **both** kinds of arcs is
\[
       \gg n^5/(P^2Q^2(\log n)^{O(1)}).
\]
This defeats a uniform positive-part or absolute
sample estimate at the forced \(n^{4+\delta}/(P Q^2)\)
scale on **all** shifted auxiliary grids when
\(a+\delta<1\), even after imposing mixed signs.
It does not defeat a genuine average over independent
auxiliary primes. The input here depends on the
exceptional \(r\) and on the one translating phase
\(\theta\); the exact scalar count is not inferred
from the positive portion of its samples.
