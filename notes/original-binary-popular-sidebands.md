# Many genuine nonzero sidebands with binary ancestry at one modulus

**Proved under the critical near-sixth low-fold hypothesis.** The same
integer sideband is already a popular *binary-score* translation and
supports the full unmasked two-tooth inventory. Below the square-root
complement there are a power-many such sidebands at one modulus, with
genuine real coarse labels. This does not supply a signed sideband
after an adaptive probe, does not apply the original scalar hypothesis
at arbitrary super-fifth excess, and does not close the eighth moment.

Let \(M=n^{2+o(1)}\), \(S=f(X)\) for a fixed integral cubic,
\(|X|=n\), and \(|kS|\le Ln^2\) for every fixed \(k\). Here
\(L=n^{o(1)}\) can increase between estimates. Put \(Y=2S\), as a
set, so \(|Y|=n^{2+o(1)}\) by the binary divisor bound and Cauchy.
Set \(G=|F|^4\), \(C_4(t)=\widehat G(t)\), and \(\nu(t)=C_4(t)^2\).
All \(C_4(t)\) are nonnegative integer counts; there is no level cut
or angular factor in these definitions. In particular \(t,d\) below
are **physical integer differences of scores**, not angles.

## 1. One fixed native factor, many literal second-prime sidebands

Fix \(0<\eta<1\) and a fixed positive integer \(j\). Choose a typical
\(R=p^j=n^{1+o(1)}\) at the scale \(p\asymp n^{1/j}\).
Put \(Q_0=n^{1-\eta+o(1)}\), \(m=n^{\eta+o(1)}\), and
\(D=RQ\) for typical primes \(Q\asymp Q_0\), \(Q\ne p\).
Then there are at least \(m/L\) different nonzero physical \(d\)
divisible by \(D\) with
\[
 \begin{split}
 B_d&=Y\cap(Y-d), \qquad |B_d|\ge n^2/L,\\
 C_4(d)&\ge |B_d|,\qquad
 \widehat {|F|^8}(d)\ge n^6/L,\qquad
 \sum_t \nu(t)\nu(t-d)\ge n^{10}/L .                         \tag{1}
 \end{split}
\]
The same \(d\) is used in each line and in both books.

Here and below the typicality needed for \(R\) is for a fixed finite
family of predetermined true sets. In particular
\(|Y\bmod R|\ge R/L\) by the
[prime-power projection theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md).
A fibre of \(Y\bmod R\) has size at most \(Ln\): add representatives
of the \(R/L\) occupied residues to the fibre inside \(2Y\). Thus
there are at most \(Ln^3\) pairs in the same \(R\)-class. Each nonzero
integer difference has only divisor-many prime divisors in the
\(Q\)-dyad; exact equality contributes \(|Y|\). By averaging and
Markov, for typical \(Q\)
\[
 \sum_{c\bmod D}|Y_c|^2\ll L n^3/Q+|Y|,\qquad
 |Y\bmod D|\ge D/L,\qquad Y_c=Y\cap(c+D\mathbb Z).
\]
The middle and final scale comparisons concern actual \(D\asymp
n^{2-\eta+o(1)}\), not independent residue coordinates assigned to the
same score. Adding one genuine representative per occupied class to
the elements of \((Y-Y)\cap D\mathbb Z\), inside \(2Y-Y\), bounds that
kernel by \(Lm\); it likewise bounds the kernel of any fixed signed
fold of \(Y\), using one further translate by \(Y\).

For \(r(d)=r_{Y-Y}(d)=|B_d|\), Cauchy in the same actual \(D\)-cells gives
\[
 \sum_{d\in D\mathbb Z\setminus\{0\}}r(d)
    =\sum_c |Y_c|^2-|Y|
    \ge |Y|^2/D-|Y|\ge n^{2}m/L .                          \tag{2}
\]
The last inequality uses fixed \(\eta>0\). The kernel cap and
\(r(d)\le |Y|\) show that at least \(m/L\) of the nonzero \(d\)'s have
\(r(d)\ge n^2/L\), by increasing \(L\). Each \(d\) can come from only
divisor-many different \(Q\)'s; over typical \(Q\)'s this gives
\(n^{1-o(1)}\) different \(d\)'s with the same native factor \(R\).
At the endpoint \(\eta=0\), take \(RQ\) in a fixed dyad contained in
\([|Y|/8,|Y|/4]\); then (2) still gives a subpower menu with at least one
nonzero \(d\) satisfying (1) for each typical \(Q\) in that dyad.

For any \(t\), each pair in \(B_d^2\) of difference \(t\) gives
a pair in \(Y^2\) of difference \(t-d\), by adding \(d\) to its
second coordinate. Therefore
\[
 C_4(t),\,C_4(t-d)\ \ge r_{B_d-B_d}(t).
\]
Both are the **actual** Fourier counts; one may assign a single
genuine binary representative to every score, or keep all of them
in \(C_4\). Since \(|B_d-B_d|\le Ln^2\) and
\(\sum_t r_{B_d-B_d}(t)=|B_d|^2\), the second and fourth power means
give respectively
\[
 \sum_t C_4(t)C_4(t-d)\ge |B_d|^4/|Y-Y|,\qquad
 \sum_t C_4(t)^2C_4(t-d)^2\ge |B_d|^8/|Y-Y|^3 .
\]
These are the two remaining assertions of (1). They supply the
[nonzero two-tooth sideband](https://github.com/Su-long-ai/math/blob/73b477e8/checkpoints/original-smooth-two-tooth-nonzero-sidebands.md)
with binary ancestry, not merely a different large Fourier frequency
on some unrelated root mask. There are at least \(n^2/L\) distinct
\(t\)'s with \(r_{B_d-B_d}(t)\ge n^2/L\) by the same support and
multiplicity argument; in particular one can discard \(t=0,d\).

## 2. The *same* old cell and the coarsened true top word

Use the \(d\)'s from §1. At any such \(d\), at least \(D/L\) old cells
\(c\bmod D\) have
\[
                    |Y_c\cap(Y_c-d)|\ge m/L.               \tag{3}
\]
Indeed the total is \(|B_d|\ge n^2/L\); each old cell is bounded by
\(Lm\) by translating with representatives of \(Y\bmod D\).
The cost of the cells below the threshold, with \(L\) enlarged, is
negligible. Double counting the rich \((c,d)\) pairs, at least \(D/L\)
cells simultaneously satisfy (3) for at least \(m/L\) of the same
nonzero \(d\)'s. This is not a different \(d\) picked for every
individual binary owner.

There is also a uniform *real* spacing statement. Fix a representative
\(R_0\asymp R\) for the native dyad **before choosing \(p\)**, set
\(\Omega=M^2R_0\), \(\Xi_0=\Omega Q_0\), and use the fixed true short host
\[
 Z=(kY-kY)\cap[-A\Xi_0,A\Xi_0]
\]
for sufficiently large fixed \(A,k\), with \(k\) chosen for the
bounded folds in use. At these scales
\(|Z|=RQ_0/L\) to \(L RQ_0\) and \(|2Z|\le LRQ_0\):
the [all-grid bounds](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md)
give the upper, and the genuine \(D_{\rm raw}=1\) short chord lower
gives the lower (here the normalized raw length is \(RQ_0\), strictly
between \(n\) and \(M\) in exponent). Fix \(R\) also typical for this
one predetermined \(Z\), so it occupies \(R/L\) classes. Its fixed
\(R\)-fibres are at most \(LQ_0\), using \(2Z\). Averaging the nonzero
collisions over \(Q\) gives
\[
 \mathbb E_Q\sum_{c\bmod RQ}|Z\cap(c+RQ\mathbb Z)|^2
       \le L |Z|Q_0/Q+|Z|\le L|Z| .
\]
Consequently \(|Z\bmod RQ|\ge |Z|/L\) and every short host fibre
has at most \(L\) points for typical \(Q\), again using \(2Z\).
All tests for \(Y\), the short host, and the needed bounded folds
can be simultaneous. This does not require an exceptional set
chosen *after* an adaptive real center.

In any real interval of length \(\Xi_0\), two members of
\((Y-Y)\cap RQ\mathbb Z\) have a difference in the fixed symmetric
short host and divisible by \(RQ\). Subtract one fixed member of
the interval to get an injection into its short zero fibre.
The same argument for \(Y_c\) itself also applies. Thus all such
intervals have at most \(L\) readings, simultaneously. In particular
each rich old cell and the same \(d\)-stock occupy \(m/L\) distinct
coarse top labels \(\lfloor s/\Xi_0\rfloor\) and
\(\lfloor d/\Xi_0\rfloor\), respectively, out of \(Lm\) possible
labels. Changing \(\Xi_0\) by a bounded real factor does not alter
the assertion. Unlike the finer chart with complementary \(Q\)
alone, this uses the **product** \(RQ\) jointly with a coarsened
physical top coordinate. In that chart the binary score cell
square sum is at most \(Ln^2\) by the true binary divisor
multiplicity; a possible exceptional flat binary score has
weight at most \(n\) and adds \(O(n^2)\) by the two-term square
bound. No deletion is needed for (1). Hence the joint
[Fejér budget](https://github.com/Su-long-ai/math/blob/da57ab85/checkpoints/original-joint-bright-frequency-graph.md)
applies at \((RQ)\,m=n^{2+o(1)}\). One may alternatively state just
the unweighted score-cell count without any representation convention.

Finally the normalized translation set \(\{d/(RQ)\}\) itself has
size \(m^{1+o(1)}\) and every fixed fold has size at most \(Lm\),
by the kernel estimate in §1. A further typical prime \(q'\asymp m\)
independent of \(p,Q\) therefore retains \(m/L\) distinct residues
of these same translations, by physical extrapolation on that
actual normalized set. This is simultaneous coarse physical
and extra modular diversity, not a claim that the two labels are
independent. No conclusion has been obtained about their
phase after another nonlinear adaptive test. In particular
these estimates alone do not replace the fine \(Q\)-only
Fejér accounting or bound the original isolated real winner.


## 3. Common deeper directions and true cross-sideband cubes

One can use the same \(d\)'s in genuine higher-order transfers. Write
\(\Delta\) for the chosen old bank of size at least \(m/L\), and
\(B_d\) as in (1). After freezing \(R,Q\), choose an independent
typical prime \(q'\) at a dyad \(m/n^{o(1)}\), small enough that
\(D'=Dq'\le \min_{d\in\Delta}|B_d|/4\). The conditional divisor
average on pairs in the same \(D\)-class of \(Y\), with fibre cap
\(Lm\), gives
\[
 |Y\bmod D'|\ge D'/L,\qquad
                  |(Y-Y)\cap D'\mathbb Z|\le L.             \tag{4}
\]
This is the same fixed-native argument as in §1; \(Y,D\) are
frozen before the extra prime. For each \(d\), use Cauchy on
\(B_d\bmod D'\) and subtract the exact identical-score diagonal:
\[
 \sum_{h\in D'\mathbb Z\setminus\{0\}} r_{B_d-B_d}(h)
                   \ge |B_d|^2/D'-|B_d|\ge n^2/L .
\]
Sum over \(d\in\Delta\); by (4) one common **nonzero** \(h\) has
at least \(n^2/L\) genuine rectangle bases for each of at least
\(m/L\) of the old \(d\)'s:
\[
                          y,\quad y+d,\quad y+h,\quad y+d+h\ \in Y .
\]
In particular \(h\) itself satisfies (1), and in this argument
the two \(d\)-parallel copies are the same actual translation of
the same original binary-score set. With any fixed number of
successive independent \(q'\)'s, repeat on the corresponding
cube-base sets in place of \(B_d\). The dyad is diminished by a
subpower before the next prime to dominate the actual new base
cardinality. A future prime can avoid the prime divisors of the
bounded signed combinations of all earlier nonzero directions,
apart from the identically zero combination; this ensures that
the new \(h\) creates no repeated cube vertex.

There is a simultaneous variant with **all** common deeper
directions divisible by a single \(D'=Dq'\). Fix \(0<\zeta<1\),
preselect \(q'_0=m^{1-\zeta+o(1)}\), and take typical
\(q'\asymp q'_0\) after choosing \(D\). Use
\(K'=(Y-Y)\cap D'\mathbb Z\), which now has size \(m^{\zeta+o(1)}\).
The upper follows from the conditional projection in (4) with
\(L m^\zeta\) in place of \(L\) for the kernel; the lower follows
from \(\sum_{h\in K'}r_{Y-Y}(h)\ge |Y|^2/D'\) and
\(r_{Y-Y}(h)\le |Y|\). For arbitrary \(A_0\subset Y\), the same
Cauchy inequality without deleting the diagonal gives
\[
   {\mathbb E}_{h\in K'}|A_0\cap(A_0-h)|
                         \ge |A_0|^2/(L n^2).                \tag{5}
\]
For each \(d\), start from \(A_0=B_d\), iteratively intersect with
its shift by each independent uniform \(h_i\in K'\), and use Jensen
in (5). For any fixed \(k\), the expectation of the final common
base size is at least \(n^2/L\). Removing tuples with a nontrivial
signed relation \(\sum_i\epsilon_i h_i=0\),
\(\epsilon_i\in\{-1,0,1\}\), costs at most
\(O_k(|Y|/|K'|)\): conditioning on the other choices fixes at
most one value of a coordinate with nonzero coefficient. This is
power-small. Sum over \(d\in\Delta\). A single \(k\)-tuple of
common deep directions thus retains at least \(m/L\) old \(d\)'s,
each with \(n^2/L\) bases, on the literal \((k+1)\)-cube
\[
                 y+\epsilon d+\sum_{i=1}^k\omega_i h_i\in Y
            \qquad(\epsilon\in\{0,1\},\ \omega\in\{0,1\}^k).
\]
The optional finitely many \(d\)'s producing a repeated vertex
can be discarded directly.

In fact all these score cubes may be chosen to have their
vertices separated by \(M^3/n^\gamma\) for every prescribed fixed
\(\gamma>0\). To see this preselect the further symmetric short
host of width \(O(M^2 R_0 Q_0 q'_0)\) before any prime selection.
It has cardinality \(RQq'/L\) to \(L RQq'\), with low-fold
bounds, by the same real-window argument as in §2. At the
\(R\)-projection its fibres have size at most \(LQ_0q'_0\).
Conditioning successively on typical \(Q\) and \(q'\) bounds
the next fibres first by \(Lq'_0\) and then by \(L\), by the
same collision average and translate argument. Consequently
every real interval of width \(M^3/n^\gamma\) contains at most
\(L(1+m^\zeta n^{-\gamma})\) members of \(K'\);
the analogous bound for the old \(\Delta\) is
\(L(1+m n^{-\gamma})\). For each signed combination involving
an \(h_i\), conditioning on its other terms bounds the proportion
of forbidden choices by a fixed power saving. The combinations
involving \(d\) alone cost a fixed-power fraction of \(\Delta\).
The preceding expectation and pigeonhole can be performed after
these deletions.

The deeper relations are exact and on the same old bank. They
kill the two rational phases from \(R,Q\) on every cube edge,
and additionally the new \(q'\)-phase on every deep edge.
The residual **real** phases on the cubes are not asserted to
be aligned. The argument does not convert additive score cubes
into cubes in the original raw roots, and cannot use the PTE
cube identity on their roots.


## 4. A signed, finite-phase-free roof in the reduced chart

Take one fixed set of root weights \(v_x\), \(|v_x|\le1\), and
\(F_v(\theta)=\sum_xv_x e(\theta f(x))\). Put
\(c_h=\widehat{|F_v|^4}(h)\), the genuine signed coefficient of
four raw slots, independent of the test angle. In the one-extra-prime
case of §3 put \(B=m^{\zeta+o(1)}\), \(D'=RQq'=n^{2+o(1)}/B\),
and \(K'=(Y-Y)\cap D'\mathbb Z\). Take a fixed
\(\Lambda\asymp_f M^3\) larger than twice the full \(h\)-support
diameter, and \(H\asymp \Lambda/\Omega=n^{1+o(1)}\).
For any real offset \(w\), all actual tested points
\[
          w+a/D'+\tau/\Lambda,\quad a\bmod D',\quad |\tau|\le CH
\]
satisfy the physical bank bound, for every fixed \(s\ge4\),
\[
       \sum_{|\tau|\le CH}\sum_{a\bmod D'}
               |F_v(w+a/D'+\tau/\Lambda)|^{2s}
                    \le L n^{2s} H/B .                     \tag{6}
\]
In particular at most \(LH/B\) of these points can have
amplitude \(n/n^{o(1)}\), for a specified subpower loss.
The phase \(a/D'\) may equivalently be given by three coprime
CRT coordinates of respective orders \(R,Q,q'\), each selected
arbitrarily. The shared \(w\) and mask are not selected anew for
each \(\tau\).

Indeed with \(\sigma_z=\operatorname{coeff}_z(F_v^2)\), residue
orthogonality gives a positive real function
\[
 \begin{split}
 R_{D'}(\theta)
   &= \sum_{h\in K'}c_h e(\theta h)
     = \sum_{a\bmod D'}\left|\sum_{z\equiv a\,(\bmod D')}
                                \sigma_z e(\theta z)\right|^2,\\
 \sum_{a\bmod D'}|F_v(\theta+a/D')|^4&=D' R_{D'}(\theta).
 \end{split}
\]
Every \(c_h\) is bounded by the unweighted \(C_4(h)\le Ln^2\).
The higher short-window cap at the end of §3 says \(K'\) has
at most \(L\) elements in any interval of width comparable to
\(\Lambda/B\), with subpower variations harmless. Fejér
majorization on \(|\tau|\le CH\), followed by the nonnegative
absolute Gram bound, therefore gives
\[
 \sum_{|\tau|\le CH}|R_{D'}(w+\tau/\Lambda)|^2
  \ \le\ L H\sum_{h\in K'}|c_h|^2
  \ \le\ L H B n^4 .
\]
More explicitly, the kernel between \(h,h'\) is bounded by
\(O_C(H(1+H|h-h'|/\Lambda)^{-2})\), by the fixed choice of
\(\Lambda\). The number of \(h'\)'s in each consecutive interval
of width \(\Lambda/B\) is \(O(L)\), and \(H\ge B/L\), so the
row sum is \(O_C(LH)\). The offset contributes unit factors.
At any \(\tau\) the second line of the exact identity is
\(\le LD'B n^2\le Ln^4\). Bound the higher power by the square
of this fourth-moment sum times \((Ln^4)^{s/2-2}\); the last
two displays and \(D'B=n^{2+o(1)}\) give (6).

There is also an actual signed **nonzero** layer at each such
bright point. For any \(\theta\), residue Cauchy gives
\(R_{D'}(\theta)\ge |F_v(\theta)|^4/D'\). At a bright \(\theta\)
the lower is \(n^2 B/L\). Its exact \(h=0\) term is at most
\(Ln^2\), and the terms with unweighted \(C_4(h)\) below a
sufficiently small subpower threshold times \(n^2\) are negligible
by \(|K'|\le LB\). The remaining real signed sum is still
\(\ge n^2 B/L\). For these nonzero \(h\), the unweighted binary
translation \(r_{Y-Y}(h)\ge n^2/L\) follows from the binary
divisor multiplicities (the possible exceptional flat binary
score contributes only \(O(Ln)\) away from \(h=0\)). Thus these
same terms have large unweighted two-tooth stock by §1, while
the signed probe here is only the fixed physical linear phase.
In particular all three finite phases vanish on this signed
layer exactly, not after an unsigned union bound.

At \(B>1\) by a fixed power, (6) would contradict a densely
populated native \(R\asymp H\) bright graph **in this reduced
chart**. It does not assert the existence of that graph: the
usual exact separated reading uses complementary finite factor
of size about \(n\), not \(n/B\). With the smaller factor the
direct chart has \(B\)-many genuine short residual readings,
and partitioning into their modal values loses exactly the
improvement in (6). This accounting leaves a true phase or
cross-chart supply gap.


## 5. A raw-chord spectral transfer via positive-semidefinite Fejér

Here a separate chart uses a **subpower smaller** old product
\(D=RE<n\) and no extra \(q'\). It is a way to recover actual raw
ancestry in a real spectral transfer; it is not a replacement for
the \(D'>n\) stock of the earlier sections. Use the model of §1,
\(H\asymp n\), \(\Lambda\asymp_f M^3\),
\(E=n^{o(1)}\) coprime to \(R\), \(q\asymp n/E\) a prime
coprime to \(RE\), and
\(R=n^{1+o(1)}\) typical at its own prime(-power) scale.
Write \(U=n^2/D\). Require \(D\le n/L_0^{C_0}\), where \(L_0\)
is the **individual amplitude-scale loss** stated next, and
\(C_0\) is sufficiently large. This inequality is used before
any density losses from the graph/rectangle and is not claimed
to dominate them.

Suppose a fixed nonnegative indicator mask \(v_x\) of at least
\(n/L_0\) roots is used on a genuine chart. On \(qE/L\) edges of a
row-column graph of literal labels \(b\bmod q,\gamma\bmod E\),
suppose the actual angles and amplitudes are
\[
 w+\alpha_{b,\gamma}/R+b/q+\gamma/E+
              (t_A(b)+t_B(\gamma))/\Lambda,\qquad |F_v|\ge n/L_0 .
                                                               \tag{7}
\]
Fixed translates of the finite labels can be absorbed in \(w\);
both \(t\)-lists have integer values of magnitude \(O(H)\).
One source of this hypothesis is the actual anchored rectangle in
[the common-flat chart](https://github.com/Su-long-ai/math/blob/bf27a685/checkpoints/original-common-flat-bright-rectangles.md).
For use there, the scalar-section and fractional-bin amplitude
losses can be set using the fixed complementary \(Eq\)-and-real
projection, independent of a subpower choice to shrink \(R\).
The projection to \(Eq\) of the short host still loses only a
subpower when \(E\) is subpower: first ignore its congruence,
then average over \(q\sim n/E\), losing at most \(E\).
The subsequent anchored graph may lose powers of \(n/R\)
in its **density**. All those factors are absorbed in \(L\),
not in the hypothesis \(D\le n/L_0^{C_0}\).

Define the actual nonzero raw chord coefficients
\[
 a_h=\#\{(x,y)\in X_v^2:f(x)-f(y)=h\},\quad
       h\in D\mathbb Z\setminus\{0\},\qquad a_h=0\ \text{otherwise},
 \qquad
 k_d=\sum_h a_h a_{h-d}.
\]
Each raw chord comes from the same true mask as (7).
No artificial sign assignment or equality of the two raw
root differences is imposed. The \(k_d\)'s are the literal
differences of two such nonself raw score chords. Then, for the
probability \(\mu(d)=k_d^2/\sum_e k_e^2\), there are \(q^2/L\)
different ordered off-diagonal row pairs \(b,b'\) with
\[
       \operatorname{Re}\widehat\mu\left(
          (b-b')/q+(t_A(b)-t_A(b'))/\Lambda\right)\ge 1/L.    \tag{8}
\]
The stock \(\mu\) is fixed by \(R,E,v\) independently of \(q\)
and of the selected chart angles. The \(d=0\) summand can be
discarded. On the monotone shell the zero raw score has exactly
\(|X_v|\) representations; without the shell at most \(3|X_v|\)
would suffice for the following argument.

To prove (8), the binary divisor estimate gives \(a_h\le L\)
for each nonzero score difference; this is a count of genuine
root pairs, not a claim that \(D\) divides the raw difference
\(x-y\). The possible score differences lie in the true fixed-fold
kernel \((S-S)\cap D\mathbb Z\), of size \(LU\): projection
modulo the typical factor \(R\) alone gives this cap by the
usual translate injection, with \(E\) subpower. Thus
\(\sum_h a_h\le LU\).
Residue Cauchy on \(S_v\) and the choice of small \(D\) give
\(\sum a_h\ge U/L\). Bounded-fold kernel size and Cauchy therefore
give
\[
 |\operatorname{supp} k|\le LU,\quad
 \max k_d\le LU,\quad
 U^3/L\le \sum_d k_d^2\le L U^3,\quad k_0^2\le L U^2.       \tag{9}
\]
Also any real interval of width comparable to \(\Lambda/H\)
contains at most \(L n/R\) points of this kernel, still a
subpower. For this, use differences into the predetermined
short score host at width \(O(M^2 n)\) and project that host
onto its \(R/L\) occupied native residues. There is **no**
claim of an \(L_0\)-size cap independent of the shrinkage of
\(R\); its subpower cost only enters the final \(L\).

Let \(n_v=|X_v|\) and
\[
 P_b(t)=n_v+\sum_h a_h e((w+b/q+t/\Lambda)h)
       =\sum_{c\bmod D}\left|\sum_{\substack{x\in X_v\\f(x)\equiv c\,(\bmod D)}}
                  e((w+b/q+t/\Lambda)f(x))\right|^2 .
\]
For every bright vertex (7), the finite \(R,E\) components
vanish on the score differences modulo \(D\), and residue
Cauchy yields \(P_b(t_A(b)+t_B(\gamma))\ge n^2/(L_0^2 D)\).
The small \(D\) margin implies that
\[
        Q_b(t)=|P_b(t_A(b)+t)-n_v|^2\ge U^2/L_0^C
\]
at that vertex. This square is nonnegative at **all** times,
so removing zero from the raw contribution does not create
an uncontrolled negative off-cell term. Its true coefficient
at \(d\) is \(k_d e((w+b/q+t_A(b)/\Lambda)d)\).

For fixed \(b,t\), only \(L\) distinct bright finite labels
can count toward (7): their total fourth budget over native
\((\alpha,\gamma)\) at the same \(b/q+t/\Lambda\) is
\(D\sum_{h\in(2S-2S)\cap D\mathbb Z}c_h e(\theta h)\le Ln^4\),
using \(|c_h|\le Ln^2\) and the same kernel-size cap.
Consequently there are at least \(qE/L\) distinct incidences
\((b,t_B(\gamma))\) with the squared lower. The column times
take at most \(E\) values, so Cauchy gives a genuine weighted
Fejér lower \(\gg q^2 E U^4/L\) for
\(\sum_t w_H(t)|\sum_b Q_b(t)|^2\), using nonnegative triangular
weights \(\asymp1\) on the tested \(O(H)\) times.

Let \(K_F\) be the **positive semidefinite** Fejér Gram on
the physical \(d\)-values in (9) for these weights, and
\(V_{b,d}=k_d e((w+b/q+t_A(b)/\Lambda)d)\).
The upper is \(\mathbf1^* V K_F V^*\mathbf1\).
Its row sum in absolute value is at most \(LH\) by the
real short-window occupancy just proved and summation of
the decaying Fejér kernel. Therefore
\[
   0\le K_F\le LH I,\qquad
   \sum_{b,b'}\sum_d k_d^2
                  e(((b-b')/q+(t_A(b)-t_A(b'))/\Lambda)d)
                 \ge q^2 E U^4/(LH).
\]
This matrix comparison does not demand that individual
off-diagonal score terms be small or have a sign. The
left divided by \(\sum k_d^2\) is at least \(q^2/L\) by
(9) and \(EU/H\asymp n/R\ge1/L\).
The removal of \(b=b'\) and of \(d=0\) costs a fixed power
relative to this bound, using \(q=n^{1+o(1)}\) and (9).
Averaging real parts, each at most one, proves (8).

Thus the shared real spectral condition need not be
supported only on arbitrary four-root lags: it can be
obtained with two literal raw nonself chords in the same
masked alphabet, at a below-\(n\) old modulus. This does
not control the ratio of their raw differences or turn
their difference into a **single** raw chord. It is not
legitimate to apply centered one-chord progression
bounds to \(\operatorname{supp}\mu\).

The [finite regression](../experiments/original-binary-popular-sidebands.py)
checks the exact nonzero Cauchy account, same-cell populations,
both physical power-mean lower bounds, the common-deep rectangle,
signed residue Parseval, and the raw-squared PSD comparison on
literal cubic examples.
It does not verify typical-prime asymptotics.


## 6. A common sheared retuning excludes an edge-rich affine column-time law

This conditional result compares two actual readings of the **same**
bright graph. Unlike a separate positivity argument on the two charts,
it supplies one positive double spectrum on their common real phases.
The hypothesis is an affine law on an edge-rich part of a column list,
not an assertion that this law follows from small additive defects.

Continue the near-sixth setup \(M=n^{2+o(1)}\) with polynomial height,
the fixed integer \(\Lambda\asymp M^3\), and \(H\asymp n\). A fixed-fold
true score set is a set of values in \(jS-jS\) for fixed \(j\).
For all the finitely many folds below, assume the usual bounds
\(Ln^2\) globally and \(LnU\) for their actual symmetric short
hosts of width \(O(\Lambda U/H)\), \(U\ge1\). As before, \(L=n^{o(1)}\)
can increase. Take independent typical coprime \(D_1,D_2=n^{1+o(1)}\)
and a separate prime \(q=n^{\beta+o(1)}\), \(\beta>0\) fixed.
In the typicality choices \(D_1\) is first, then \(D_2\), then \(q\);
the additional prechosen tests for \(D_2\) are specified below.
Fixed prime powers of a prescribed exponent are also permissible
for \(D_1,D_2\) using the corresponding divisor average.

Suppose a fixed root indicator \(v\) and an actual graph of
\(\ge qD_2/L\) pairs \((b,\gamma)\) have
\[
 \theta_{b,\gamma}=w+b/q+\gamma/D_2+
       (A(b)+B(\gamma))/D_1+(T(b)+U(\gamma))/\Lambda,\qquad
             |F_v(\theta_{b,\gamma})|\ge n/L.                 \tag{10}
\]
Here the finite labels \(A,B\) are represented in \([0,D_1)\);
\(T,U\) are integers of magnitude \(O(H)\). These are literal
real phases; a fixed native phase at a previously anchored
coordinate belongs to \(w\). A chart with this shape is obtainable
by the two-way box in the
[common-flat construction](https://github.com/Su-long-ai/math/blob/bf27a685/checkpoints/original-common-flat-bright-rectangles.md),
with output \(b,\gamma\) and complementary phase
\((\beta_1/D_1,\tau/\Lambda)\). This does not assert the following
extra hypothesis: suppose that on columns carrying \(\ge qD_2/L\)
of the actual edges,
\[
                         U(\gamma)=s B(\gamma)+c_0             \tag{11}
\]
for one slope \(s\) and intercept \(c_0\). Then (10) is impossible.
The same proof works with an error as small as the required
subpower bright-amplitude tolerance in (11), if \(s\) is from
a subpower prechosen list of bounded-height rational slopes.

For fixed \(b\) and first finite output
\(c=(A(b)+B(\gamma))\bmod D_1\), at most \(L\) actual bright
\((\gamma,T(b)+U(\gamma))\) are possible. Indeed fourth-power
Fejér in \(D_2\)-by-real time at the fixed other phases costs
at most \(LD_2Hn^2\le Ln^4\), by the true short zero-fibre
cap modulo \(D_2\). This assertion allows us to keep the same
dense graph after transposing the two finite column readings.
In particular, in (11) there are at least \(n/L\) distinct
integer \(B(\gamma)\) on active columns. The integer \(U\)
values and their range \(O(H)\) imply that \(s\) is rational with
numerator and denominator at most \(L\) in magnitude: the
denominator divides all differences of the \(B\)'s, and the
span of these \(B\)'s is at least \(n/L\).
Enlarge \(L\) to make the list of all such candidates subpower.

Choose one fixed active column \(\gamma_0\) and one fixed
first output \(c\) so that \(\ge q/L\) rows have both an
actual bright edge at \(\gamma_0\) and an actual bright edge
at \(c\). These need not be the same edge. Indeed if \(m_b\)
is the active \(\gamma\)-degree then the active \(c\)-degree
is at least \(m_b/L\); sum their products over \(b\) and average
over the two anchors. Select an actual \(\gamma_b\) on the
second edge. Fix one of the boundedly many carries in
\(B(\gamma_b)=c-A(b)+jD_1\) by pigeonhole. The two genuine
angles on these rows have the exact shared remainder
\[
 \xi_b=b/q+(T(b)-sA(b))/\Lambda,\quad
 \theta_{1,b}=\xi_b+A(b)(1/D_1+s/\Lambda)+w_1,\quad
 \theta_{2,b}=\xi_b+\gamma_b/D_2+w_2,                          \tag{12}
\]
where \(w_1,w_2\) do not depend on \(b\).
To treat the tolerant version of (11), replace the two angles
by the right sides in (12). The change in \(F_v\) is at most
\(O_f(n)\) times the time error, so the same subpower bright
lower survives if the tolerance was small enough beforehand.

Let \(\rho\) be the probability on true four-slot differences
whose Fourier transform is \(|F_v|^4/|X_v|^4\). This is a
nonnegative measure because \(v\) is an indicator, and its
transform is nonnegative at every real phase. The ordinary
binary divisor bound, allowing the one possible exceptional
flat score at cost \(O(n^2)\), gives \(\|\rho\|_\infty\le L/n^2\).
Write \(m\ge q/L\) for the retained row count. The average
of \(\widehat\rho(\theta_{1,b})\widehat\rho(\theta_{2,b})\)
on these rows is at least \(1/L\). Expand with independent
\(d,e\sim\rho\). Bin \((1/D_1+s/\Lambda)d\bmod1\) into intervals
of width at most \(1/(D_1L^C)\), and bin \(e\bmod D_2\) exactly.
Since \(A(b)<D_1\), replacing the first bin phase by its
center costs \(O(L^{-C})\) uniformly. Choose \(C\) large enough.
Within each pair of bins \((r,u)\) the two discarded row
phases now form one unit scalar \(\lambda_b(r,u)\); the factor
\(e(w_1d+w_2e)\) is independent of \(b\) and has modulus one.

Cauchy first removes this latter factor and yields
\[
 \mathbb E_{r,u}\mathbb E_{d,e\mid r,u}
       \left|m^{-1}\sum_b\lambda_b(r,u)e(\xi_b(d+e))\right|^2
                                                        \ge1/L.
\]
In the expanded Gram, Cauchy on \((r,u,b,b')\) then removes
the bin-dependent unit scalars. If \(\rho_{1,r},\rho_{2,u}\)
are the two normalized conditional laws, the resulting lower is
\[
 \mathbb E_{r,u,b,b'}
 \left|\widehat{\rho_{1,r}}(\xi_b-\xi_{b'})
       \widehat{\rho_{2,u}}(\xi_b-\xi_{b'})\right|^2\ge1/L.
\]
The two bin labels are independent, so writing
\(\mu_i\) for the bin-probability-weighted mixture of each
conditional law convolved with its reflection, this gives
\[
     \mathbb E_{b,b'}\widehat{\mu_1*\mu_2}(\xi_b-\xi_{b'})
                                                               \ge1/L. \tag{13}
\]
This is one joint lower at the **same** pure frequencies.
It does not infer an intersection from two separate positive
Gram averages. There are no adaptive phases remaining in
either factor.

Both \(\mu_i\) have atoms at most \(L/n\). For any bins of
positive mass \(p_j\) and any \(k\), the contribution of
bin \(j\) is
\(p_j^{-1}\sum_{d,d-k\in j}\rho(d)\rho(d-k)\le\|\rho\|_\infty\).
There are at most \(Ln\) bins in each case, so even very
small bin masses need not be discarded. The second measure
is supported on \(D_2\mathbb Z\). The first has support in the
**prechosen** true shear strip
\[
 K_s=\{k\in W:\ \|(1/D_1+s/\Lambda) k\|
                               \le 2/(D_1L^C)\},              \tag{14}
\]
where \(W\) is a symmetric fixed-fold enlargement, chosen
independently of \(D_2\) and the chart. In a physical interval
of width \(\Lambda/H\) the real term \(D_1sk/\Lambda\)
varies by at most \(L\). Formula (14) thus permits only \(L\)
residues of \(k\bmod D_1\) there; the true short zero-fibre
bound gives \(L\) actual \(k\)'s per interval. The same proof
works on bounded folds of \(K_s\), changing \(W\) and the strip
width by fixed factors. In particular they have size at most
\(Ln\). If \(|K_s|<n/L\) the atom bound and mass one already
contradict (13).

Before choosing \(D_2\), test simultaneously the subpower
list of all such \(K_s\) of size at least \(n/L\).
The plain physical divisor average gives
\(|K_s\bmod D_2|\ge n/L\) for typical \(D_2\)
on this list (enlarge its own allowed subpower losses).
Add representatives of these classes to a single fibre in
\(K_s+K_s\); the just-proved bound shows that every
\(D_2\)-fibre has \(L\) elements. Thus
\(\mu_1(D_2a+j\text{ for any }a)\le L/n\) for each residue \(j\).
Together with the second support and its atom bound this
gives \(\|\mu_1*\mu_2\|_\infty\le L/n^2\).

Finally take \(q\) typical for the fixed symmetric short
difference host of the bounded true support containing
\(\mu_1*\mu_2\). On a full \(q\)-by-real chart the
squared Fourier budget of this convolution is at most
\[
                      L\max(1,q/n).                          \tag{15}
\]
To verify it, use \(q\)-orthogonality and the absolute Gram
bound for positive Fejér in the real numerator. Each physical
interval of width \(O(\Lambda/H)\) in a fixed \(q\)-class
contains at most \(L\max(1,n/q)\) true scores, by the short
projection and translate bound. The support has total mass
one and atom size \(L/n^2\), giving (15). Clearing the
denominator of \(s\) and enlarging the real numerator range
by a subpower leaves this budget unchanged at subpower precision:
the Fejér short width can only become smaller, and the
extra number of tested real modes is subpower.
On the other hand (13) gives \(\ge q^2/L\) off-diagonal
pairs (apart from \(O(q)\)) with transform at least \(1/L\).
They include \(\ge q/L\) different actual \(q\)-differences,
hence distinct grid points in (15). Since \(q\) is a power
of \(n\), this is a contradiction.

The hypothesis (11) is an actual edge-weighted line
condition. It is not an automatic consequence of a small
additive defect, a dimension bound, high ordinary energy,
or separate short-fibre bounds on the two charts. Arbitrary
digital column maps remain outside this argument.


## 7. Nonlinear algebraic columns are excluded by one actual derivative menu

Use the same actual chart (10), but forget (11) and the
extra shear tests on \(D_2\). The fixed moduli and true short-fibre
hypotheses of (15) are still needed. Suppose \(J\) selected
columns carry at least \(qJ/L\) edges and all their points
\((B(\gamma),U(\gamma))\) lie on a single irreducible nonlinear
complex algebraic plane curve \(\mathcal C\) of degree \(d\).
A bound uniform as \(d\) varies is the following: this is
impossible if, for any fixed \(\eta>0\),
\[
                       J^2\ \ge\ n^{1+\eta}d^2\max(1,n/q).
                                                               \tag{16}
\]
For \(J\ge n/L\) this excludes every bounded-degree nonlinear
locus and also degrees growing up to a suitable fixed power.
A bounded union can be reduced to one component by keeping
an edge-rich component. For real irreducibility one either
has a geometrically irreducible component, or the real points
lie in finite intersections of conjugate complex components.
These intersections contribute at most \(O_d(qL)\) edges
by the bounded multiplicity at each \(b,B(\gamma)\).
Vertical lines give at most \(qL\) edges; the other lines
on \(n/L\) edge-active columns were handled in §6.

Indeed fix \(c=(A(b)+B(\gamma))\bmod D_1\) and retain one
actual chosen column \(\gamma_b^c\) for each incident \(b\).
There are at most \(L\) other selected edges over a fixed
\((b,c)\), by the real fourth-power bound used in §6. Thus
if \(r_c\) is the number of retained rows, then
\(\sum_c r_c\ge qJ/L\).
Write \(\tau_b^c=T(b)+U(\gamma_b^c)\) and
\(\xi_b^c=b/q+\tau_b^c/\Lambda\).
For each \(c\), all the angles
\(\xi_b^c+\gamma_b^c/D_2+c/D_1+w\) are genuinely bright.
Use \(\rho=\operatorname{coeff}(|F_v|^4)/|X_v|^4\) as in §6.
The common factor \(e((c/D_1+w)d)\) is independent of the
row, and the row gauge \(e(\gamma_b^c d/D_2)\) is fixed
after conditioning \(d\bmod D_2\). Jensen and the same
Gram Cauchy, now on a **single** conditioned measure, give
\[
 \sum_{b,b'\text{ at }c}
          \widehat\mu(\xi_b^c-\xi_{b'}^c)\ge r_c^2/L ,
 \quad
 \mu=\sum_{u}p_u\,\rho_u*\check\rho_u ,
                                                               \tag{17}
\]
where \(\rho_u\) denotes the normalized conditional law and
\(p_u\) its mass. Crucially \(\mu\) is common to **every** \(c\).
It is a probability supported on \(D_2\mathbb Z\) in a fixed
true score fold, with atom at most \(L/n\). Its transform
is nonnegative. The full real \(q\)-by-\(H\) squared Fourier
budget in (15) is therefore at most \(L\max(n,q)\) for this
single \(\mu\), by the same proof with its true atom bound.
Consequently the genuine menus
\[
 \mathcal M_g=\{t\in\mathbb Z: |t|\le O(H),\
              \widehat\mu(g/q+t/\Lambda)\ge1/L\},\qquad
             \sum_{g\bmod q}|\mathcal M_g|\le L\max(n,q),       \tag{18}
\]
contain all but a subpower-controlled part of (17) at an
appropriately decreased threshold. Cauchy on \(c\bmod D_1\)
gives at least \(q^2J^2/(Ln)\) actual triples \((c,b,b')\)
in the menus. Diagonal \(b=b'\) costs at most \(O(qJ)\),
which is power-smaller under (16) (also for \(q<n\)).

For a fixed \(b,b'\) with \(A(b)\ne A(b')\), fix the two
bounded carries in \(B(\gamma_b^c)=c-A(b)+jD_1\); there
are only a bounded number of choices for them. Fix also
\(t\in\mathcal M_{b-b'}\). These data give a prescribed
physical translation between the two points of \(\mathcal C\):
its horizontal displacement is \(A(b')-A(b)+(j-j')D_1\)
and its vertical displacement is \(t-T(b)+T(b')\).
In particular the horizontal displacement is nonzero,
by the representative convention. An irreducible nonlinear
plane curve cannot equal its translate by a nonzero vector:
invariance would make its defining polynomial constant
along that translation direction, by restricting to all
integer shifts and then to the whole complex line.
Irreducibility over \(\mathbb C\) would force a line.
Bézout now gives at most \(d^2\) intersection points and
hence at most \(d^2\) allowed \(c\)'s for the fixed data,
since the first actual horizontal coordinate determines \(c\).
Summing over \(g=b-b'\) and (18), all triples with
\(A(b)\ne A(b')\) cost at most \(L d^2 q\max(n,q)\).
This is power-smaller than the preceding lower by (16).

In the surviving equal-\(A\) triples let \(m_a\) be the
number of rows at \(A=a\), and let \(E_a\) count the retained
actual \((b,c)\) edges at those rows. There are at most
\(\sum_a m_a E_a\) equal-\(A\) triples, with \(\sum_a m_a\le q\).
Thus some \(a\) carries at least \(qJ^2/(Ln)\) retained
edges. Fix one actual \(\gamma_0\) among the \(J\) columns
to retain at least \(qJ/(Ln)\) rows at this same \(A=a\).
By (10) their actual bright angles are now
\(b/q+T(b)/\Lambda+\text{constant}\), with different \(b\)'s.
The original flat \(\rho\), with atom bound \(L/n^2\),
gives at most \(L\max(1,q/n)\) bright points in this pure
chart, by (15). This is again power-smaller, proving (16).

The proof also gives a genuine necessary derivative
condition without any algebraic hypothesis. On any edge-rich
column family in the numerically significant range above,
if there is no equal-\(A\) escape, the same actual pure menus
force large translate intersections of its column graph for
some nonzero horizontal translations. This conclusion is
not an inverse theorem supplying an algebraic locus: digital
graphs can have large translate intersections without a
dense low-degree algebraic component.


## 8. A polynomial-density affine patch also suffices

Here both \(D_i=n^{1+o(1)}\) as in §6. Fix \(\delta\ge0\)
and retain an actual affine-law patch (11) on \(J\ge
n^{1-\delta}/L\) columns, with at least \(qJ/L\) edges on
these columns, not necessarily \(qn/L\). This is impossible
whenever
\[
                         7\delta<\min(1,\beta),
                         \qquad q=n^{\beta+o(1)}.             \tag{19}
\]
The losses for a growing list of possible slopes must be
included in both the \(D_2\) choice and the real chart.

The bound on multiplicity at a fixed \((b,c)\) is unchanged.
In particular the active patch has \(J/L\) distinct \(B\)
coordinates on some row, so the slope \(s=a/d\) in lowest
terms has \(d\le Ln^\delta\), \(|s|\le Ln^\delta\) and
\(|a|\le Ln^{2\delta}\). Thus the prechosen rational slope
list has size at most \(Ln^{3\delta}\). Choose \(D_1\) first
as before. The true strip \(K_s\) of (14) has at most
\(Ln^\delta\) entries per normal-width real interval, because
the term \(D_1sk/\Lambda\) varies by \(Ln^\delta\) there.
The same argument works for its bounded folds; in
particular \(|K_s+K_s|\le Ln^{1+\delta}\).

The two-anchor argument now gives at least \(qJ/(Ln)\)
common rows: its numerator is at least \(qJ^2/L\), and
there are only \(JD_1\) pairs of active column anchors
and target output anchors. On these rows the same joint
Cauchy gives (13), with both conditioned measures still
having atoms at most \(L/n\). Thus any used \(K_s\)
must have size \(N_s\ge n/L\).
For each such prechosen strip the expected number of
collisions modulo \(D_2\asymp n\) is at most
\(N_s+LN_s^2/n\le LN_s^2/n\), by the ordinary divisor average.
Give Markov a factor \(Ln^{3\delta+\eta}\) to choose
one \(D_2\) for the whole slope list, with any fixed
\(\eta>0\). For all tested slopes Cauchy yields
\[
             |K_s\bmod D_2|\ge n^{1-3\delta-\eta}/L.
\]
The translate injection into \(K_s+K_s\) therefore
bounds a single \(D_2\)-fibre by \(Ln^{4\delta+\eta}\),
even when \(N_s\) itself is only \(n/L\).
The two-spectrum convolution has atom at most
\(Ln^{-2+4\delta+\eta}\) (the second factor is supported
on \(D_2\mathbb Z\)).

Clear the denominator \(d\) in the common real numerator
of (12). Its absolute range is then at most \(Ln^{1+2\delta}\),
and the largest needed Fejér short width, with lattice
denominator \(d\Lambda\), is at most the original normal
short width: use range \(O((d+|a|)H)\). The \(q\)-typical
test can still be made on the same prechosen actual symmetric
short host. The full pure real budget is at most
\(Ln^{6\delta+\eta}\max(1,q/n)\).
The actual common rows in (13) instead force at least
\(qn^{-\delta}/L\) distinct pure points above the subpower
threshold (a possible diagonal costs only the row count
in the pair sum, and is negligible under (19)).
Choose \(\eta\) below the strict gap in (19) to contradict
the budget. This is only an improved receiver for a
supplied affine patch.


## 9. Derivative menus alone need not imply any bounded-degree curve

This is an **abstract score-chart obstruction**, not an example of
a genuinely bright cubic chart. It concerns only the last
derivative-combinatorial conditions of §7. For each fixed
degree bound \(d\) and each fixed \(\varepsilon>0\), these
conditions are compatible with a column graph in which no
degree-\(d\) nonzero polynomial vanishes on \(N^\varepsilon\)
columns. In particular an inverse theorem using only those
conditions would not suffice to close the cubic argument.

Let \(B=\exp((\log N)^{1/2}+O(1))\) be an integer,
\(r=\lfloor\log_B N\rfloor\), and \(L_0=B^r=N^{1-o(1)}\).
Take a prime \(P\in[N,2N]\) and independent uniform
\(w_0,\ldots,w_r\in\mathbb F_P\). For \(0\le x<L_0\) write
\(d_j(x)\in[0,B)\) for the base-\(B\) digits, and define
\[
 V(x)=\text{integer representative of }
      w_r+\sum_{j<r} w_j d_j(x)\quad (\bmod P).
\]
All integer \(V(x)+V(y)-V(x+y)\) with \(x+y<L_0\) lie in
a palette of at most \(O(2^r)\) values. Indeed the ordinary
binary carry-choice count in base \(B\) is \(2^{r-1}\) for
addition of two inputs: the vector of digit differences is
determined by the incoming and outgoing carries. Reduction
to \(\mathbb F_P\) introduces at most three integer lifts.
Choose finite row and column labels \(b,\gamma<L_0/4\)
and set \(A(b)=b,\ B(\gamma)=\gamma,\ T(b)=V(b),\
U(\gamma)=V(\gamma)\), with first output \(c=b+\gamma\)
(no wrap in that output). This gives \(N^{2-o(1)}\) actual
abstract edges. For every such edge \(\tau_b^c-V(c)\) is
in the palette, so all true differences \(\tau_b^c-\tau_{b'}^c\)
at the same \(c\) belong to **one** subpower-size difference
palette, independently of \(b-b'\).
These give derivative menus of total size \(qN^{o(1)}\)
for \(q\asymp N\); even the real carries are literal integers.

Here is a uniform proof of absence of a rich algebraic
locus. For a fixed nonzero polynomial \(G(X,Y)\in\mathbb
F_P[X,Y]\) of degree at most \(d\), discard at most \(d\)
vertical exceptions \(x\) for which \(G(x,Y)\) vanishes
identically. For any ordered \(k\)-tuple of remaining
inputs, let \(s\) be the affine rank of their digit
vectors over \(\mathbb F_P\). An affine basis of \(s+1\)
vectors then has independent uniform \(V\) evaluations
because of the extra uniform constant \(w_r\).
Thus the tuple is incident to \(G\) with probability at
most \((d/P)^{s+1}\). After choosing a basis among the
tuple positions and its \(s+1\) inputs, each other digit
vector has at most \(B^s\) choices: an affine \(s\)-plane
has a projection to \(s\) of its coordinates that is
injective on the plane. There are accordingly at most
\(O_k(N^{s+1}B^{s(k-s-1)})\) tuples of this rank. Summing
proves an upper bound \(B^{O(k^2)}O_{k,d}(1)=N^{o(1)}\)
for the \(k\)-th moment of the incident count at this
fixed polynomial. There are only
\(P^{\binom{d+2}{2}}\) candidate polynomials. Markov with
fixed \(k>\binom{d+2}{2}/\varepsilon+2/\varepsilon\)
and a union bound show the asserted absence with
probability tending to one. Vertical exceptions do not
affect the stated power threshold.

Finally any real or complex polynomial relation of
degree at most \(d\) on specified integer points gives
a rational relation, since the monomial evaluation
matrix is integer. Scaling and removing the coefficient
gcd gives a primitive integer polynomial, nonzero
after reduction modulo \(P\). It is among the candidates
just excluded. Thus the obstruction also rules out
real or complex curves chosen adaptively after seeing
the integer column graph.

This construction has no assigned cubic root alphabet
or positive original Fourier ledger. The true \(\mu\)
representation and its relation to actual bright
\(F_v\) in (17) are additional premises. The construction
only rules out replacing those premises by the
abstract derivative menus and the small additive-defect
condition.
