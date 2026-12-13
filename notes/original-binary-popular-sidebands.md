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

The [finite regression](../experiments/original-binary-popular-sidebands.py)
checks the exact nonzero Cauchy account, same-cell populations,
and both physical power-mean lower bounds on literal cubic examples.
It does not verify typical-prime asymptotics.
