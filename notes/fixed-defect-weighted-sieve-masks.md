# Fixed-defect ordinary-gap profiles against adaptive small-prime masks

Local continuation from Su-long-ai/math e9e1aab6. This is a
conditional power-saving exclusion, not an upper for the generic
eighth moment. No rank condition is imposed on the set of true
integer defects used in the analytic estimates.

## 1. Input and entropy calculation

Use the integrally depressed cubic \(f(x)=x^3+c x\), a fixed \(c\),
on the actual affine copy of an \(n\)-element subset of \([1,M]\).
For an oriented chord \(e=(x,y)\) let \(h_e=x-y\),
\(v_e=f(x)-f(y)\), and \(r_V(v)\) be the actual number of chords
of score \(v\). Work with the genuine profile
\[
 b_d(h)=\sum_{e:h_e=h}r_V(d+v_e)\quad(h\ne0),\qquad
 R_d=\sum_h b_d(h).
\]
One can replace \(b_d\) by arbitrary nonnegative profiles
pointwise dominated by these, including independently retaining
only pairs of nonzero actual scores. Let \(\mathcal D\) be any set
of exact \(d\)'s, \(\mathcal T=\sum_{d\in\mathcal D}R_d^2\), and
when \(R_d>0\) write \(\mu_d(h)=b_d(h)/R_d\).
Weight \(d\) by \(R_d^2/\mathcal T\).
The ordinary label \(h\) lies in a fixed signed interval of
length \(O_f(M)\). The e9e1aab6 ordinary-gap bound is
\[
 \sum_{d,h} b_d(h)^2\ll_{f,\eta}M^\eta n^4,\qquad
 \mathbb E_d\|\mu_d\|_2^2\ll_{f,\eta} M^\eta n^4/\mathcal T.
 \tag{1}
\]
It follows by exposing the two outer chords after expanding the
square, then applying divisors to the difference of two chord
scores of the same \(h\), which is \(\pm3 h w(2y+w+h)\).
If the difference is zero, the quadratic same-length chord has
at most two mates and the outer binary energy is fourth scale.
For the unrestricted energy one can discard both zero-score
chords without losing a representative mass: at a fixed \(d\)
the deleted total is at most \(2r_V(0)r_V(d)\), whose squared
sum is \(O(M^\eta n^4)\). Apply the triangle inequality in
exact \(d\) to the original total \(\|r_{V-V}\|_2=\sqrt{T_8}\).

For \(M\asymp n^2,\ \mathcal T\ge n^{5+\delta}\), (1) and
Markov give effective support \(\|\mu_d\|_2^{-2}\ge
n^{1+\delta-\epsilon}\) except \(o(1)\) weighted \(d\)-mass
for any fixed \(\epsilon>0\) and sufficiently small \(\eta\).
For example a different set of at most
\(L\) actual labels prescribed at each exact \(d\) can carry
only \(O_{f,\eta}((L M^\eta n^4/\mathcal T)^{1/2})\) on
average, by pointwise Cauchy and Jensen. There is no unconditional
way in this argument to label or shorten the support by choosing
new ordinary coordinates after \(d\) is known.

## 2. What the weighted larger sieve does and does not give

For any probability weights \(\mu\) in an interval of length
\(H=O_f(M)\), let \(\mu_p\) be projection mod \(p\). Counting
nonzero actual differences by their prime divisors gives
\[
 \sum_{p\le Q}(\log p)\|\mu_p\|_2^2
       \le \log(2H)+C Q\|\mu\|_2^2.                       \tag{2}
\]
At equal labels the weight is \(\|\mu\|_2^2\); at unequal
labels the sum of \(\log p\) over eligible \(p\) is at most
\(\log H\). If a projected measure is supported in \(E_{p,d}\),
subtract \(1/|E_{p,d}|\) to express its exact squared distance
from uniform on this support. Thus (2) allows a contradiction,
for example, if all support sizes are \(\le(p+O(1))/2\)
across the whole prime range \(p\le n^{1+\kappa}\) with
\(0<\kappa<\delta\): the baseline is \(2\log Q+O(1)>\log(2H)\)
beyond its diagonal error in weighted average. A single dyadic
band of such a deficit only contributes \(O(1)\) to the baseline;
one cannot plug a dyadic signed marker or an available local
permutation into (2).

For comparison, the collision stability in §2.5 of OpenAI's
[The additive indecomposability of the primes](https://github.com/openai/math/blob/main/preprints/the-additive-indecomposability-of-the-primes-September-24-2026/paper.pdf)
uses globally complementary residue supports of two measures.
The sum of the two baselines is at least \(4/p\), saturating the
pair budget and leaving \(O(\log\log X)\) there. We do not have
that complementary hypothesis for ordinary gaps. We only use the
elementary collision calculation (2), not the paper's conclusion
or its later tensor machinery.
[Croot–Mao–Pohoata–Yip, arXiv:2607.15311](https://arxiv.org/pdf/2607.15311)
gives an inverse conclusion on the subpower
\(\exp(c\sqrt{\log N}/\log\log N)\) scale at the square-root threshold,
with a matching example, not a direct fixed-power intersection.
[Croot–Mao–Yip, arXiv:2510.08862](https://arxiv.org/pdf/2510.08862)
requires simultaneous containment in prescribed modular APs of
length at most \(p^{1/2-\epsilon}+1\) for its rank-one conclusion.
Neither premise follows from small score doubling.

On one dyadic prime band \(p\sim P\), \(P=n^a\), of positive
prime density, the direct additive large sieve in e9e1aab6
gives the stronger short-band bound
\[
 \mathbb E_{p,d}\,p\|\mu_{d,p}-U_p\|_2^2
   \ll_{f,\eta} M^\eta\log(2P)\frac{n^4}{\mathcal T}
                         \frac{M+P^2}{P}.                 \tag{3}
\]
It holds with any retained true-defect family. Thus adaptive
constant-density exclusions conflict with large energy in
\(|a-1|<\delta\), with corresponding total variation saving.
For much smaller \(p\), arbitrary masks cannot be handled by (3),
but arithmetic masks can be handled as follows.

## 3. A high moment over adaptive quadratic masks

Fix \(j\ge1\), and a band \(\mathcal P\subset[P,2P]\) of
\(Z\gg P/\log(2P)\) odd primes greater than \(2j\). For a given
pair \((p,d)\), allow either type of local mask:
\[
 F_{p,d}(h)=
 \begin{cases}
    e_p(a h^2+b h)& a\ne0,\\
    \chi_p(G(h))&
      \deg G\le D,\ G\text{ not a constant times a square
      over }\overline{\mathbb F_p}.
 \end{cases}
\]
All coefficients and choices can depend arbitrarily on \(p,d\)
and on the observed profiles. Let \(\beta_{p,d}\) be the
maximum absolute bias \(|\mathbb E_{\mu_d}F_{p,d}|\) over any
family of admissible masks (including the whole family).
There is an absolute \(C_j\) for each \(j\) such that
\[
 \mathbb E_d\left(\mathbb E_{p\in\mathcal P}\beta_{p,d}\right)^{2j}
 \ll_{f,j,\eta} (D+1)^{C_j}
   \frac{M^\eta n^4}{\mathcal T}
           \left(\frac{M}{Z^j}+P^j\log(2P)\right).        \tag{4}
\]
This allows \(D=O(\log n)\) at only a polylogarithmic cost.
In particular, at \(M\asymp n^2,\ \mathcal T\ge n^{5+\delta}\)
and \(P\asymp n^{1/j}\), one has
\(\mathbb E_{d,p}\beta_{p,d}\ll n^{-\delta/(2j)+o(1)}\)
(with arbitrarily small fixed power loss). More generally the
numerator exponent is governed by \(\delta-|ja-1|>0\).

**Proof.** For each \(d\) select one maximizing mask per prime,
and multiply it by a unit complex number \(\omega_{p,d}\) so
that its \(\mu_d\)-mean is nonnegative. Let
\(H_d(h)=Z^{-1}\sum_{p\in\mathcal P}\omega_{p,d}F_{p,d}(h)\).
Expand \(\sum_h|H_d(h)|^{2j}\) on the full signed interval of
length \(O_f(M)\). A prime appearing in a term is active if
its signed multiplicity is nonzero for an additive mask,
or its multiplicity is odd for a quadratic character mask.
Each inactive prime must occur at least twice. An inactive
additive mask is identically \(1\); an inactive quadratic
character mask is the indicator that \(G(h)\ne0\bmod p\).
By inclusion-exclusion over the at most \(D\) roots at each
inactive prime, these indicators give at most
\((D+1)^{2j}\) terms, each an arithmetic progression
condition of pitch coprime to all active primes.

If there are \(s>0\) active primes, put \(Q_0\) equal to their
product. Normalized additive Fourier coefficients of each
active factor are \(O((D+1)/\sqrt p)\), for all frequencies
including zero, by the quadratic Gauss sum or the one-variable
mixed [Weil bound](https://doi.org/10.1073/pnas.34.5.204).
In the additive case the signed exponent is nonzero mod \(p\)
as \(p>2j\). In the character case the nonsquare condition
ensures the bound, even at frequency zero. CRT makes the
normalized coefficients on \(Q_0\) of size
\(\ll (C(D+1))^s Q_0^{-1/2}\).
On each of the inclusion-exclusion progressions, completion over
\(Q_0\) bounds the interval sum by
\[
  (D+1)^{O_j(1)}
        \left(M/\sqrt{Q_0}+\sqrt{Q_0}\log(2Q_0)\right).
\]
Indeed the progression parameter has unit pitch mod \(Q_0\),
and the sum of absolute geometric interval transforms
at nonzero frequencies is \(O(Q_0\log(2Q_0))\).
No origin coefficient is thrown away.

In an expanded term with \(s\) active primes there are at
most \(j+s/2\) distinct primes, so the term count is at most
\(O_j(Z^{j+s/2})\). As \(Q_0\ge P^s\), the sum of all
\(M/\sqrt{Q_0}\) terms after normalization is
\(O_j(M/Z^j)\), using \(Z\ll P\).
The incomplete error after normalization is
\(O_j(P^j\log(2P))\), since \(s\le2j\).
When \(s=0\), use \(O_j(Z^j)\) terms of size \(O_f(M)\).
This proves the requisite bound for \(\sum_h|H_d(h)|^{2j}\)
uniformly in all adaptive selections.

Finally, for \(r=2j/(2j-1)\), Hölder and
\(\|\mu_d\|_r\le\|\mu_d\|_2^{1/j}\) give
\[
 |\mathbb E_{\mu_d}H_d|^{2j}
     \le \|\mu_d\|_2^2\sum_h|H_d(h)|^{2j}.
\]
Weight by the true \(R_d^2/\mathcal T\) and use (1).
Coefficients selected for one \(d\) need not be valid at another.
This proves (4).

## 4. Rank-independent analytic estimate; fixed-rank patch exclusion

Allow an arbitrary modular rank-\(r\) GAP depending on \((p,d)\),
\(G=u+\sum_{i=1}^r v_i[0,L_i-1]\bmod p\) with
volume \(V=\prod_i L_i\le p^{1/(r+1)-\gamma}\), \(r,\gamma\)
fixed. No properness is needed. Let
\(J=\lfloor p^{\gamma/r}\rfloor\). Given a residue \(\alpha\),
group its \(r(r+1)/2\) fractional coordinates
\(\alpha v_i v_\ell/p\bmod 1\), \(i\le\ell\), into boxes
of side \(O_r(1/(J L_iL_\ell))\).
There are at most \(O_r(J^{r(r+1)/2} V^{r+1})<p\) boxes.
Two of the \(p\) residues occupy the same box. Their nonzero
difference \(a\) has
\(\|a v_i v_\ell/p\|\le 1/(C_r J L_iL_\ell)\);
for a large fixed \(C_r\) this makes
\(\|a(h-u)^2/p\|\le1/(10J)\) for all \(h\) in the GAP.

The normalized nonnegative Fejér kernel
\(K_J(t)=J^{-2}|\sum_{\ell=0}^{J-1}e(\ell t)|^2\)
is bounded below by an absolute positive constant on this arc.
Its Fourier coefficient mass is \(1\) and its constant coefficient
is \(1/J\). Since \(J<p\), all nonconstant terms after substitution
are among the quadratic additive masks in (4), up to unit factors.
Therefore
\[
 \mu_{d,p}(G)\ll J^{-1}+\beta_{p,d}.                       \tag{5}
\]
At \(P\asymp n^{1/j}\), the weighted mean of the supremum of this
GAP mass is \(O(n^{-\min(\gamma/(rj),\delta/(2j))+o(1)})\).
The same holds with proportionate loss for a union of a subpower
number of modular GAPs (even adaptive ones). This is a genuine
power exclusion over very short *ordinary-gap* patches, regardless
of the rank or physical localization of the exact \(d\)'s. It does
not say that an arbitrary thick carrier for \(d\) creates such
patches for \(h\).

## 5. A true chord-score interface and its logarithmic barrier

At a fixed \(p>3,d\), suppose the first scores \(v=v_e\bmod p\)
available to the ordinary profile lie in a prescribed list
\(Z_{p,d}\subset\mathbb F_p^\times\) of \(m\le K\) residues.
For an actual first chord put \(s=x+y\). Its identity gives
\[
 4v=h(3s^2+h^2+4c),\qquad
 F_v(h):=3h(4v-h^3-4ch)=9h^2s^2 \pmod p.                 \tag{6}
\]
For \(h\ne0\), it is necessary for at least one \(v\in Z_{p,d}\)
that \(F_v(h)\) be a square, zero allowed. For every nonempty
subset of \(Z_{p,d}\), the product of its \(F_v\)'s is geometrically
nonsquare: the cubics \(g_v=4v-h^3-4ch\) are pairwise coprime
and coprime to \(h\), and each odd-degree \(g_v\) has an odd
root multiplicity. The product degree is at most \(4K\).

Except at a set of \(O(K)\) residues (zero or polynomial roots),
the indicator that none is a square is exactly
\(2^{-m}\prod_{v\in Z_{p,d}}(1-\chi_p(F_v(h)))\).
Its constant term is \(2^{-m}\) and its other terms have coefficient
absolute sum less than \(1\), and are masks in (4). Moreover,
\(\mathbf1_{h=r}=p^{-1}\sum_{a\bmod p}e_p(a(h-r)^2)\)
gives every one-point mass at most \(p^{-1}+\beta_{p,d}\).
Thus the total \(\mu_d\)-mass of first actual chords whose score
reduces into this list is at most
\[
      1-2^{-K}+O\big((K+1)(p^{-1}+\beta_{p,d})\big).        \tag{7}
\]
Here the probability interpretation is the true weighted
pair-of-chords distribution at \(d\), projecting the first gap
to \(\mu_d\), so the bound also holds when only a portion of the
score support lies in the list. If all contributing first
integer scores are nonzero, allowing local \(v=0\) can be
handled separately: the weighted average over a fixed power
prime band of \(p\mid v\) is \(O_f(1/Z)\) by the divisor labels
of each actual nonzero \(v\). The exact zero-score branch may
instead be discarded before setting up (1).

For \(K\le c_{\delta,j}\log n\) sufficiently small and
\(P\asymp n^{1/j}\), (4) and (7) force a power-size missing first-score
mass on any fixed positive proportion of the weighted pairs
\((p,d)\). In particular a putative thick *scalar* carrier that
forced that list containment (or enough stronger almost containment)
would be ruled out without invoking rank-one BSG.

There is a sharp limitation on a local-support-only implementation.
In pure cubes take an inert prime \(p\equiv2\bmod3,\ p>3\), and
arbitrary \(d\in\mathbb F_p\). For any fixed \(h\ne0\), proportion
\(1/2+O(1/p)\) of \(v\in\mathbb F_p\setminus\{0,-d\}\) satisfy
the square condition in (6): \(v\mapsto F_v(h)\) is affine
invertible. A random list of \(K>\log_2p+O(1)\) such residues
covers all unit \(h\) with positive probability by the union
bound. A greedy choice gives the same bound. For every hit,
(6) is sufficient to produce the first true *field* chord of gap
\(h\) and score \(v\); the companion field chord has score \(d+v\)
and exists because cubing is a field bijection. Thus even
\(O(\log p)\) candidate first scores can make **all** unit ordinary
gaps locally admissible at fixed \(d\).
Likewise, at fixed nonzero first and companion gap residues, the
equation at level \(d\) is a nondegenerate binary quadratic
\(3h_2 s_2^2-3h_1s_1^2=4d+h_1^3-h_2^3+4c(h_1-h_2)\).
For nonzero right-hand side it has \(p-\chi_p(h_1h_2)\)
solutions, and for zero it always has \((0,0)\); the count follows
by completing the norm form (split or nonsplit). There is no
automatic local residue deficit for the externally fixed scalar
\(d\).

The logarithmic covering and conic are finite-field statements,
not counterexamples with a common positive-integer set across
primes. They isolate the unresolved transfer: the true integer
carrier must force persistent narrow ordinary-gap patches,
few score options at fixed \(d\), or additional correlation
beyond solvability in each individual field. Arbitrary thick
carrier geometry or the e9e1aab6 signed permutation extraction
has not yielded that transfer.

