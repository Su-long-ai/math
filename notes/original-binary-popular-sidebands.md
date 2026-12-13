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
