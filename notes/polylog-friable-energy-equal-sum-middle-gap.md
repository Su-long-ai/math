# Equal-sum rows with a short middle gap

19 December 2026 UTC. **A positive local bound for the actual sorted
four-root word. It does not show that general words have a short
middle gap or prove S01.** This uses the original shared integer sum,
not a window of anticipated sums or a shifted stock.

Freeze \(y\le C(\log H)^{3/2}\), and let \(A\) be any subset of the
positive \(y\)-smooth integers through \(H\). Write \(E=E(A)\) for the
full ordered additive energy at the same height and cutoff. The
absolute estimates below hold without coprimality, hence also for the
strict [cross-coprime count](polylog-friable-energy-cross-coprime-reduction.md).

## 1. The actual sum row

Every nontrivial equal-sum word has, after sorting its four
occurrences, the form
\[
 a\le b\le c\le d,\qquad a+d=b+c=S.
\]
Indeed the other two pairings would force both summand multisets to
be identical by the ordering. The middle gap is \(c-b\), the outer
span is \(d-a\), and the common edge gap is \(K=b-a=d-c\).
In the strict cross-coprime difference convention, repeats within
one witness force gap zero. An equality across the two witnesses
forces the common root to be \(1\). If it occurs in the same signed
slot the other two roots coincide as well; if it occurs in opposite
signed slots the other two positive roots sum to \(2\).
In either case no strict nonzero word survives. The bound also
allows repeated middle occurrences in a nontrivial general word.

Let \(T(D,W)\) count such words with \(c-b\le D\) and \(d-a\le W\),
where \(1\le D,W\le H\), and put
\[
 r_Z(S)=\sum_{\substack{x,x'\in A\\x+x'=S\\|x-x'|\le Z}}1,\qquad
 B_Z=\sum_S r_Z(S)^2.
\]
The exact anchor is \(S\). The two true pairs recover the sorted
word, with only a constant number of original slot assignments.
Thus
\[
 T(D,W)\ll\sum_S r_D(S)r_W(S)\le (B_D B_W)^{1/2},
 \qquad T(D,H)\ll (B_D E)^{1/2}.                           \tag{1}
\]
Dropping trivial orientations, restricting coprimality, or imposing
other positive filters cannot increase these bounds. Conversely no
artificial zero gap has been counted using a strict nonzero theorem.

For fixed \(S\), the true \(x\) in \(r_Z(S)\) lies in
\([(S-Z)/2,(S+Z)/2]\), and \(x'=S-x\) is determined and still
required to belong to \(A\). The uniform real translated interval
cap is \(H^{o(1)}(1+Z)^{1/3}\), see the
[primitive envelope](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
The same cap at each first root gives
\(\sum_S r_Z(S)\ll H^{1/3+o(1)}(1+Z)^{1/3}\).
Consequently
\[
 B_Z\ll H^{1/3+o(1)}(1+Z)^{2/3},\qquad
 T(D,W)\ll H^{1/3+o(1)}(1+D)^{1/3}(1+W)^{1/3}.            \tag{2}
\]
For \(D=H^\gamma,W=H^\omega\), the second upper is an absolute
fixed-power payment if \(\gamma+\omega<5/4\) by fixed slack.
For example \((\gamma,\omega)=(.36,.88)\) gives \(.74666\ldots\);
the edge gap can then have scale \(H^{.88}\). Without restricting
the outer span, (1) pays a fixed power relative to the true \(E\)
if \(E\ge H^\beta\) and \(\gamma<(3\beta-1)/2\).

## 2. A fixed improvement beyond the \(5/8\) middle-gap exponent

Uniformly for \(3/5\le\gamma\le13/20\) and \(D=H^\gamma\),
there is a fixed \(0<\rho\le1/2\) such that
\[
 B_D\ll H^{(1+2\gamma-(1-\gamma)\rho)/3+o(1)}.             \tag{3}
\]
For the first moment \(\sum_S r_D(S)\), the pairs whose smaller
root is at most \(D H^{.01}\) have both roots at most
\(2D H^{.01}\), so their cost is
\(H^{2(\gamma+.01)/3+o(1)}\). This includes all their actual
diagonals. Every other pair lies in a common interval \([V,2V]\)
for one of \(O(\log H)\) overlapping dyads (take \(V\) from a
ratio-\(\sqrt2\) scale just below the smaller root). Use
\(V\gg D H^{.01}\) and \(V\le H\).
Divide the real line into consecutive cells of width \(D\);
a pair at distance at most \(D\) occupies one cell or adjacent
cells. This positive relation costs at most a constant times the
square sum of the actual cell sizes. Apply
[mixed cells, Theorem 1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
with modulus \(1\), \(W'=V/D\), keeping the same \(y\) frozen.
The resolution \(R=V/D\) has fixed power margins
\(V^{.004}\le R\le V^{.4}\) for all sufficiently large \(H\).
Use one \(\rho\le 1/2\) for the entire range. In each dyad the
first moment is at most
\[
 H^{o(1)} V^{2/3}(V/D)^{-(1+\rho)/3}
 \le H^{(1+\gamma-(1-\gamma)\rho)/3+o(1)} .
\]
The low-root exponent is smaller than this last exponent by at
least \(\big((1-\gamma)(1-\rho)-.02\big)/3>0\). Summing the
logarithmically many dyads and multiplying the first-moment upper
by \(\sup_S r_D(S)\) proves (3).

At \(\gamma=5/8+\rho/64\), the exponent in (3) is
\(3/4-11\rho/96+\rho^2/192\le3/4-\rho/10\). Hence for every
\(E\ge H^{3/4-\rho/20}\),
\[
 T\big(H^{5/8+\rho/64},H\big)\ll E\,H^{-\rho/40+o(1)}.     \tag{4}
\]
All smaller middle gaps follow by monotonicity. In particular, the
edge gap and the outer span may both be a fixed positive fraction
of \(H\) in (4). If one additionally uses (3) on the first side
of (1) and (2) on the second, the absolute exponent becomes
\((1+\gamma+\omega)/3-(1-\gamma)\rho/6\) on its stated
\(\gamma\)-range. No near-extremal control of energies at
independent heights is needed for these estimates.

## 3. Distinction and limitation

In difference orientation \((a,b)\) and \((c,d)\) the two
adjacent gaps used in the
[determinant windows](polylog-friable-energy-real-determinant-windows.md)
have magnitudes \(K\) and \(K+c-b\), with determinant magnitude
\(K(K+c-b)\). The middle gap is their difference, not either
one. Also (1) does not require the least and greatest roots to
approach the endpoints of a preassigned macro interval.

For a finite check, \(H=10^6,\ y=\lfloor(\log H)^{3/2}\rfloor=51\)
permits the true word \((550056,661168,664411,775523)\). It has
\(S=1325579,\ c-b=3243,\ K=111112\). The prime supports in
its four sorted slots are respectively
\(\{2,3,13,41,43\},\{2,31,43\},\{11,17,19\},\{7,17,19\}\);
the original same-difference witnesses \((a,b)\) and \((c,d)\)
are therefore cross-coprime. The other difference orientation need
not be cross-coprime.
The determinant magnitude is \(12706212760\). In the fixed
interval \([H/2,H]\) this example is outside the elementary
small-determinant and near-maximal determinant windows.
For contrast, the true cross-coprime word
\((550000,620494,779433,849927)\) at the same \(H,y\) has
\(c-b=158939\) and \(K=70494\), actually outside the
middle-gap cutoff in (4). These are arithmetic checks only.

Decomposing the true radii \(|x-S/2|\) into narrow consecutive
shells does not force a pair into the central shell. Cauchy
after such a partition incurs the menu of shells unless there
is independent information on the true cross-shell counts at
the same \(S\). The proof controls the already close-middle
subfamily, not the long-middle, long-edge complement.
