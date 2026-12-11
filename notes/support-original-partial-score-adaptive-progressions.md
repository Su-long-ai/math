# Original partial-score progression receiver after genuine raw anchors

This is a receiver on one original cubic eighth-moment equation, not a
supplier of a short progression or of a prime tag. It upgrades the
[whole four-score interval theorem](https://github.com/Su-long-ai/math/blob/964349c8/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#stronger-whole-quartet-bound-n2-consecutive-score-labels-at-any-step-already-cost-only-ln5)
to mixed physical slots and to progression choices that may depend on
earlier actual roots. For either pure or nonpure cubics the coefficients
of the partial reading can also vary with those earlier roots.

## 1. The actual octets and their early adaptive windows

Fix an integral cubic \(f\), an alphabet \(A\subset[-M,M]\cap\mathbb Z\)
of size \(n\), and the original ordered physical equation
\[
 \sum_{\ell=1}^8\epsilon_\ell f(x_\ell)=0,\qquad x_\ell\in A,\qquad
 (\epsilon_1,\ldots,\epsilon_8)=(+,+,+,+,-,-,-,-).
\]
Choose \(k\in\{3,4,5\}\) distinct slots for the read, in any distribution
across the two shores. Freeze \(j\le 6-k\) **other** slots first.
For each actual preceding raw packet \(a\in A^j\), the whole read
is \(U_a=\sum_{i=1}^k c_i(a) f(z_i)\) on those \(k\) slots, with all
\(c_i(a)\ne0\). One may choose the slots by a fixed rule from \(a\)
as well: bounded many slot choices may be partitioned first. The
coefficients need not agree with the signs in the original equation.

For that exact packet, give \(J_a\) ordinary integer APs of total
length \(W_a\) (arbitrary offsets, steps and lengths). For **every
fixed integral cubic**, pure or nonpure, allow arbitrary integer
coefficients \(|c_i(a)|\le M^{C_0}\) for fixed \(C_0\), even when
the period contains their factors to arbitrary depth. Fixed many
rational coefficients and rational APs of polynomial coefficient
height are equivalent by clearing denominators; the lengths do not
change. Put \(L=M^{o(1)}\), with implicit constants allowed to
depend on \(f,k,C_0\). The number of actual octets for which
\(U_a\) lies in this packet's union is at most
\[
       \boxed{\ L\left(n^{5-j}\sum_a J_a+n^{3-j}\sum_a W_a\right).\ }\tag{1}
\]
Unused packets have \(J_a=W_a=0\). In particular a uniformly subpower
number of \(n^{2+o(1)}\)-term windows per packet costs only \(Ln^5\).
Neither being in the all-plus mother shore nor sorting the octets
according to their score multiplicity is needed.

**Unconditional early-divisor interface.** Freeze any two original
raw roots and form a nonzero true chord score \(D=f(x)-f(y)\) from
them. Every positive divisor of \(|D|\), or just its prime divisors,
is available on this exact prefix; the entire list has size \(L\).
On three *other* original slots form any fixed signed sum. For each
of the available steps one may choose any prefix-readable offset
and any integer quotient interval of length at most \(n^{2+o(1)}\).
The set of all original octets satisfying even one of these tests
costs \(Ln^5\), also after retaining any further physical privacy
mask. This includes a bounded menu of offsets/windows per divisor,
or a subpower menu. The divisors do not incur the size of the ambient
prime bank. No conclusion says the original octets satisfy such a
test, produce any specific offset, or have a supplied short quotient
interval; that is a separate positive-supply question.

### Common divisors of two actual adjacent recuts

As one direct use with no independently supplied short window, let
\[
       t=U+\sigma f(a),\qquad t'=U+\sigma f(b)
\]
be two actual signed recuts sharing the three read slots of \(U\)
and replacing only one raw head; \(a,b\) are the two frozen original
roots and \(\sigma=\pm1\). Require \(D=t-t'\ne0\), and write
\(g=\gcd(t,t')>0\), allowing one of the lags to vanish. On the
**same octet** \(g\mid |D|\) and \(U\equiv-\sigma f(a)\pmod g\).
Even though the actual \(g\) is not known on the prefix, all its
possible names are readable there: enumerate every divisor of
\(|D|\) above \(Q\). The full integer \(U\)-range is \(O_f(M^3)\),
so these transitions with \(g\ge Q\ge1\) have mass
\[
                  \ll L(n^5+n^3M^3/Q).                       \tag{6}
\]
Indeed for each such candidate divisor the congruence and actual
score interval give at most \(O_f(1+M^3/Q)\) AP terms. A narrower
score interval of length \(\Delta_a\) already determined by
the prior packet may replace \(M^3\); unknown subsequent roots may
not choose its location. In the critical regime \(M\asymp n^2\)
and putative excess \(T\ge n^{5+\delta}\), this is power-small
when \(Q\ge n^{4-\delta+\eta}\), with \(0<\eta<\delta\).
This prices a genuinely large **shared integral divisor** of the
cut lags; separate private moduli on different cuts are not made
common by this argument.

The full-shell part of the same proof yields a stronger cutoff
for **actual signed recuts**. For a nonpure cubic the suffix
coefficients are signs, so the CRT product is \(\gg_f q\).
On the full raw shell \(|x|,|y|\le M\) the nonconstant binary
bound is therefore \(L M^2/q\), even with no restriction on the
length of the progression. At each two-anchor prefix and each
candidate divisor \(q\ge Q\), there are at most
\(L(n^2+nM^2/q)\) actual triples (first choose the further
real root); the final three original roots cost \(Ln\).
Thus the same adjacent recut stock has mass
\[
                       \ll L(n^5+n^4M^2/Q).                  \tag{7}
\]
At \(M\asymp n^2\), (7) already costs power-small relative to
\(T\ge n^{5+\delta}\) for \(Q\ge n^{3-\delta+\eta}\), \(0<\eta<\delta\).
Both (6) and (7) count actual original transitions, regardless
of how an experiment might originally have named \(q\).

For pure cubes one can use (7) when the shared divisor tested is a
prime larger than the raw height (exclude a zero read root in the
\(Ln^5\) baseline), or when it is a prime power and the read offset
is prime-to-period. More generally for a pure signed three-slot
read congruent to \(b\) mod \(q\), put \(Q_{\rm eff}=q/(q,b)\).
For each actual triple there is one suffix pair with reduced
period \(q'\ge Q_{\rm eff}^{2/3}\). Indeed at each \(p^h\Vert q\)
some raw slot has \(t_i=\min(h,3 v_p(z_i))\le \min(h,v_p(b))\);
a uniformly chosen unordered pair contains a slot attaining the
minimum with probability \(2/3\). Sum
\(h-\min(t_i,t_j)\) weighted by \(\log p\) and choose one of the
three actual pairs. A pure suffix profile with removed scale \(d_*\)
has \(q'=q/(q,d_*^3)\); its full-shell nonconstant bound is
\[
 L M^2/(d_*^2 q')\le
 L M^2/(q^{2/3}(q')^{1/3})
 \le L M^2/(q^{2/3} Q_{\rm eff}^{2/9}).
\]
For a prime power and a primitive offset, one simply chooses a
pair containing a unit, so \(q'=q\). For a general \(q\), sum
the three choices and the subpower valuation charts. In particular
in the genuine pure recut with \(b=-\sigma f(a)\) coprime to
each selected divisor \(q\) (in the depressed cube coordinates),
the corresponding bound on \(q\ge Q\) is
\[
                         \ll L(n^5+n^4M^2/Q^{8/9}).            \tag{8}
\]
At critical height this gives the strict threshold
\(Q\ge n^{(27-9\delta)/8+\eta}\). Without a primitive or other
effective-period condition, use (6) in the pure case. Independent
coprime marks on separate cuts are not large *common* divisors.

## 2. Counting the physical read before its completion

In fact for \(k\ge3\) fixed and any one AP \(I=b+q[1,W]\), the
appropriate weighted read count itself is
\[
 \#\{z_i\in A_i:\ \sum_{i=1}^k c_i f(z_i)\in I\}
          \ll L(n^{k-1}+n^{k-3}W),\qquad |A_i|\le n. \tag{2}
\]
The different alphabets version is convenient for normalization.
An \(I\) meeting the possible score range in at most one label
costs \(O(n^{k-1})\) simply by fixing all but one root, so hereafter
\(q\) is polynomial-height. A root in a fixed bounded interval,
in any slot, likewise costs \(O_f(n^{k-1})\). Decompose into the
actual dyadic magnitude shells \(D_i\le |z_i|<2D_i\), ignoring
zeros in this way, and split signs when using monotonicity. All
shell/profile counts contribute only \(L\).

### The nonpure case, with variable coefficients

Write \(f(z)=A_0 z^3+B_0z^2+C_0'z+D_0\) and assume
\(B_0^2-3A_0C_0'\ne0\). Reserve as inner suffix variable \(y\) an
index maximizing \(\sqrt{|c_i|}\,D_i^2\), where \(v=c_y\).
Take as outer suffix variable \(x\), with \(u=c_x\), an index of
largest \(D_x\) among the remaining slots. When \(k\ge3\), an early slot \(z\)
remains and its own raw aperture is \(D_z\le D_x\).
After fixing all the early roots, intersect the translated AP with
multiples of \(\gcd(u,v)\) and divide by it. This preserves a positive
AP of length at most \(W\), unless it is empty; a singleton is
permitted. Now \(\gcd(u,v)=1\) and the same pairwise aperture
inequality
\[
 \sqrt{|u|}\,D_x^2\le \sqrt{|v|}\,D_y^2                       \tag{3}
\]
survives the common division. Relabel the resulting step \(q\).

Here is the local joint aperture at all factors \(p^h\Vert q\).
Let \(\alpha=v_p(u),\ \beta=v_p(v)\), so \(\min(\alpha,\beta)=0\);
put \(m=(h-\beta)_+\) and \(e=\min(v_p(f'(y)),\lceil m/2\rceil)\).
Use the fixed derivative-root balls at that depth. At a good prime
(with \(p\nmid 6A_0(B_0^2-3A_0C_0')\)), \(f(y)\) on such a
chart is constant modulo \(p^{\min(m,2e)}\), by Taylor expansion.
Consequently \(u f(x)\) is fixed modulo
\(p^\ell\), \(\ell=\min(h,\beta+2e)\). After dividing off the
coefficient, the outer \(x\)'s are in at most three classes of
precision
\[
                   G=\left\lceil (\ell-\alpha)_+/2\right\rceil.
\]
The elementary justification for the half-depth is that the three
roots of \(f-b'\) cannot all lie in one deep ball, uniformly in
the target \(b'\): their squared pairwise differences sum to
\(2(B_0^2-3A_0C'_0)/A_0^2\). Hence the product formula and one
bounded-low valuation force at least half the requested depth at
one algebraic root. An algebraic root ball intersecting the
integers is at most one residue class at the rounded-up precision.

For any fixed \(x\), the inner \(y\) equation for \(f(y)\) has modulus
\(p^m\), unless \(m=0\) when it imposes nothing. At an uncapped \(e\)
the logarithmic derivative of \(f-b''\) forces at least one root
distance of precision \(m-e\), as in the
[full derivative profile](https://github.com/Su-long-ai/math/blob/964349c8/checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#remove-the-squarefree-restriction-for-every-fixed-cubic).
At capped \(e\) the derivative-region chart itself gives inner
precision \(e\), **not** the potentially smaller \(m-e\) when \(m\)
is odd. In particular the sum of the outer and inner precisions is
at least \(h-\frac12\min(h,\alpha+\beta)\):
* If \(\alpha=0,\ \beta\ge h\), the outer precision
  \(\lceil h/2\rceil\) is enough.
* If \(\alpha=0,\ \beta<h\) and \(e\) is uncapped, the sum is
  at least \(\beta/2+e+(h-\beta-e)\). When capped it is at least
  \(h/2+(h-\beta)/2\).
* If \(\beta=0\) and \(e\) is uncapped, the sum is at least
  \((e-\alpha/2)_++h-e\); when capped it is at least
  \((h-\alpha)_+/2+\lceil h/2\rceil\). Both suffice also
  when \(\alpha>h\).

At a fixed bad prime the derivative-root separation and the same
Vieta identity lose only \(O_f(1)\) exponents, independent of
\(h,\alpha,\beta\). Specifically those configurations give precision
\(e-O_f(1)\) in the derivative chart, the fixed value of \(f(y)\) to
\(\min(m,2e)-O_f(1)\), and the outer root half-depth with another fixed
loss. When uncapped the logarithmic derivative uses the exact depth
\(e\) and does not incur any coefficient-dependent loss. The fixed
bad-prime losses can be combined in one constant. Thus CRT gives an
outer modulus \(g\) and a per-\(x\) inner modulus \(U\) with
\[
                   gU\gg_f q/\sqrt{\gcd(q,|uv|)}.             \tag{4}
\]
There are \(L\) choices for all depth/ball charts and residue classes,
including the inner class list for each \(x\). They depend on the
fixed early tuple, but the bound does not.

For \(D_x<g\) the outer class contains \(O(1)\) actual roots on its
shell, and pricing the inner root by \(n\) suffices. Otherwise use
\(O(D_x/g)\) and also the trivial \(n\) for the outer count. As a
function of \(y\) on its real shell, the translated AP lies in a
monotone real interval of length \(\ll_f qW/(|v|D_y^2)\).
The physical suffix count therefore has baseline \(Ln\), and
nonconstant part bounded by
\[
 L {D_x\over g}\,{qW\over |v|D_y^2 U}
 \ \ll\ L W {D_x\sqrt{|u|/|v|}\over D_y^2}
 \ \le\ L W/D_x .
\]
The last inequality uses precisely (3). Use at most \(O(D_x)\) roots
in the one early slot \(z\), and at most \(n\) in each of the other
\(k-3\) early slots; this pays the full second term of (2). The first
term uses only \(n^{k-2}\) prefixes. Picking the suffix by *raw
maximum alone* would not give this conclusion for arbitrary
nonpure coefficients.

## 3. Pure cubes, with no loss for variable coefficients

A fixed affine integral change of raw variable \(z=3A_0x+B_0\) and
a fixed scaling/translation of the AP reduce any degenerate
depressed cubic to \(z^3\). The transformed alphabets still have
\(n\) roots at polynomial height. Write each \(c_i=a_i b_i^3\) with
\(a_i>0\) cube-free and \(b_i\) a signed integer, and replace
the \(i\)-th raw alphabet by \(b_i A_i\) (still injectively, at
polynomial height). Thus each coefficient has valuation at most
two at **every** prime before any score congruence is imposed.

Fix the raw dyads \(D_i\) of these transformed roots and their
truncated divisor profiles
\[
       v_p(d_i)=\min(v_p(z_i),\lceil h/3\rceil),\qquad p^h\Vert q.
\]
Choose as inner suffix \(y\) an index maximizing
\(\sqrt{|a_i|}\,D_i^2\), and as outer suffix \(x\) an index maximizing
\(D_i/d_i\) among the **remaining** slots. In particular the two
ordinary apertures need not be ordered. Write \(d_*=(d_x,d_y)\).
Intersect the translated suffix AP with multiples of \(d_*^3\)
and divide by \(d_*^3\), and then intersect with multiples of
the common coefficient gcd and divide by that gcd. Each operation
keeps an AP of length at most \(W\) (when nonempty). Their modulus
is denoted \(q'\). These operations only remove prime factors or
decrease exponents of the original period. At each \(p\mid q'\)
at least one of \(X=x/d_*, Y=y/d_*\) is a unit. The normalized
coefficients \(u,v\) are coprime and still cube-free. Dividing
both coefficients by the same integer does not affect which
side had larger \(\sqrt{|a_i|}\,D_i^2\).

The exact local estimate in this weighted pure case is as follows.
For \(p^h\Vert q'\), let \(\alpha=v_p(u),\beta=v_p(v)\), so
\(\alpha,\beta\in\{0,1,2\}\), with at least one zero. Put
\(m=(h-\beta)_+\) and \(e=\min(v_p(Y),\lceil m/3\rceil)\).
If \(e=0\), the inner precision is \(m\): when \(m>0\), \(Y\)
is a unit and the divided equation fixes its unit cube modulo
\(p^m\); when \(m=0\) there is no requirement. The outer precision
is at least \(\lceil\min(h,\beta)/3\rceil\). If \(\beta>0\),
\(u\) is a unit and \(uX^3\) is fixed mod \(p^{\min(h,\beta)}\);
unit roots are in at most three classes, while a nonunit root is
in the zero class at precision 1. Here \(\min(h,\beta)\le2\).
If \(e>0\), \(X\) is a unit. Put \(t=\min(h,\beta+3e)\).
The fixed congruence for its unit cube gives outer precision
\(G=(t-\alpha)_+\) in at most three classes. The inner precision
is \(h-t+e\), obtained by dividing by \(p^{\beta+3e}\) when
this is smaller than \(p^h\); otherwise the chart divisibility
alone suffices. These arguments hold also at \(p=2,3\), where
unit cubes still have at most three roots modulo a prime power.

In both cases the sum of the two precisions is at least
\[
        h-\max(0,\alpha-1)-\max(0,\beta-1).
\]
For \(e>0\), it equals \(h-\min(t,\alpha)+e\), so this is immediate
from \(e\ge1\) (and stronger when \(\alpha=0\)). For \(e=0\), if
\(\beta=0\) the inner depth is \(h\); otherwise \(m\) plus
\(\lceil\min(h,\beta)/3\rceil\) can lose one exponent only when
\(\beta=2\) and \(h\ge2\). Consequently the CRT moduli satisfy
\[
     gU\ge q'/\mathcal R,\qquad
     \mathcal R=\prod_{\substack{p^2\mid q'\\p^2\mid uv}}p,\qquad
     \mathcal R\le\min(\sqrt{q'},\sqrt{|uv|}).
\]
This only includes \(p^h\) with \(h\ge2\): the local proof gives
no loss at \(h=1\). This cube-free local stratification is essential for removing
the seemingly harmless, but potentially polynomial, coefficient
loss in the coarse \(q'/|uv|\) bound.

If \(D_x/d_*<g\), use \(Ln\) for the pair as before. Otherwise the
real bound and the residue apertures give the nonconstant suffix cost
\[
 L{D_x/d_*\over g}\,{q'W\over |v|(D_y/d_*)^2U}
     \ \ll\ L W d_* {D_x\sqrt{|u|/|v|}\over D_y^2}
     \ \le\ L Wd_*/D_x .
\]
For any one remaining early index \(z\),
\(D_z/d_z\le D_x/d_x\le D_x/d_*\). Its actual root count is
\(O(D_z/d_z)\) because it must be a nonzero multiple of \(d_z\).
This pays the whole \(d_*/D_x\) factor. There is **no** assumption
that \(d_z\) is divisible by \(d_*\) or even numerically \(\ge d_*\).
The other early slots cost \(n^{k-3}\); the baseline \(Ln\) uses only
the \(n^{k-2}\) possible early tuples. This establishes (2) in
the pure case for arbitrary coefficient height \(M^{O(1)}\).

## 4. Return to exactly the original eight roots

Once the \(j+k\) true raw slots have been selected, there are
\(m=8-j-k\ge2\) still unseen roots. For \(m\ge3\) the remaining signed cubic equation has at most
\(Ln^{m-2}\) exact completions, for every value of its right side. For noncentral completions this holds also when \(m=2\); the last
paragraph handles its exceptional binary centre. This uses only the original signed scores:
in depressed integral coordinates a noncentral binary score
\(w\ne0\) has \(L\) representations by
\[
        X^3+Y^3+\kappa(X+Y)=(X+Y)(X^2-XY+Y^2+\kappa)=w
\]
and the fixed signs can be absorbed by reflections of the
respective alphabets. A centre \(w=0\) has at most \(3n\).
For \(m\ge3\), fix the first \(m-2\) unseen roots. The exceptional binary centre
requires the last of them to take one of at most three values
after the earlier \(m-3\) have been fixed. Hence that contribution
is only \(O(n^{m-2})\), and the noncentral one is \(Ln^{m-2}\).
This exact completion argument does not use the arbitrary weighted
read as a substitute for the original equation.

If \(m=2\), first count noncentral completions by the same divisor
bound. For the centre contribution, delete the final signed pair
(their depressed score sum is zero); before choosing that pair the
other six roots have one fixed signed cubic sum. Exactly \(j\) roots
of this genuine six-word are first fixed, leaving \(6-j\ge3\) roots.
The preceding general fixed-sum cap gives \(Ln^{4-j}\) six-words
per active packet; insert the centred pair in at most \(3n\) ways.
Hence its contribution is at most \(Ln^{5-j}\sum_a J_a\),
even before requiring the AP condition, and is absorbed in (1).
No artificial one-sided centred cancellation is excluded.

For each true earlier packet use (2), then this completion cap,
then sum the different intervals and packets. This proves (1).
Repeated raw
roots, zero values, all choices of shore, and ordinary signed
cancellations were counted on the upper side; no sampling or
change of the actual weight is involved. Taking only octets with
all roots private or discarding any known exceptional packet is
therefore legitimate. This does not imply a rank-one concentration
theorem for middle-score layers.


## 5. Four-anchor binary variant

The preceding suffix charts also give the binary window bound
\(L(n+W^{2/3})\) for **arbitrary polynomial-height coefficients**
on the two read slots. In either cubic case the suffix CRT estimate
is \(gU\gg q/\mathcal R\), \(\mathcal R\le\sqrt q,\sqrt{|uv|}\),
using the respective normalized alphabets, coefficients and period.
In the pure case set its two raw apertures here to
\(D_x/d_*,D_y/d_*\); the ratio is unchanged. Write
\(s=D_y/D_x>0\) in those apertures. As the chosen inner side maximizes
\(\sqrt{|c_i|}D_i^2\), one has \(|u/v|\le s^4\) and \(|v|s\ge1\)
(the latter is trivial for \(s\ge1\), and for \(s<1\) follows
from \(|u|\ge1\)). In addition to the real interval bound, the
inner variable may just be limited to its entire true shell.
For \(D_x\ge g\) the nonconstant count is therefore at most
\[
 L\min\left(D_x^2\,s\mathcal R/q,\,
           (W/D_x)\mathcal R/(|v|s^2)\right)
 \le L W^{2/3}{\mathcal R\over q^{1/3}|v|^{2/3}s}
 \le L W^{2/3}.
\]
The first inequality takes the powers \(1/3,2/3\) of the two
terms. For the second, \(\mathcal R/q^{1/3}\le\mathcal R^{1/3}\)
and \(\mathcal R\le\sqrt{|uv|}\le |v|s^2\) give
\((|v|s)^{-1/3}\le1\).
For \(D_x<g\) the baseline suffices exactly as before.
Thus one may
freeze at most four further original slots, choose the APs from
that prefix, and price the original octets by
\[
 L n^{4-j}\sum_{a,I\ {\rm in\ its\ menu}}(n+|I|^{2/3})+Ln^4,
 \qquad 0\le j\le4.
\]
For \(j\le3\) the additive \(Ln^4\) can be omitted by the previous
completion argument. For \(j=4\) charge the final binary centre
as follows: unless the four fixed anchors themselves have
zero depressed signed score, the two slots used in the read have a
single *noncentral original signed score* and have \(L\) realizations.
It need not equal their differently weighted AP read. Insert the
centred final pair in \(O(n)\) ways. If the four anchor scores
do sum to the centre, there are only \(Ln^2\) such four-words;
the two pairs have \(O(n^2)\) realizations combined at their real original centres,
so this double-centre part costs \(Ln^4\).
Therefore a subpower menu of windows with at most \(n^{3/2+o(1)}\)
terms is already affordable for a binary recut selected after four
real anchors. As a specific use, two signed lags sharing a binary
\(U\) and differing only at four known distinct other slots have
a shared divisor \(g\mid (t-t')\), when that difference is nonzero;
its price with \(g\ge Q\) is
\(L[n^5+n^4(M^3/Q)^{2/3}]\) by the same early enumeration.


## Verified physical regression

[GitHub Actions 48832860872, job 150151650728](https://github.com/Su-long-ai/math/actions/runs/48832860872/job/150151650728)
ran the [exact checked source](https://github.com/Su-long-ai/math/blob/cf91541b82e28c9451e4bfc3fa64cdd6b8b2e605/experiments/support_original_partial_score_progression.js)
on both a pure and a nonpure signed alphabet. It checks 159,597
actual nonpure local hits (7,386 odd caps and 119,148 instances
where a coefficient consumes the entire depth), and 13,426
weighted pure local hits, including 2,151 in the square-factor
loss class. The composite weighted pure dyad picks outer
\(d_x=15\), not the smallest remaining divisor 10; the removed
common raw factor is 3 and neither early divisor is a multiple
of it. The original physical signed divisor menu retains
541,240 nonpure and 170,922 pure ordered octets (14,760 and
5,694 wholly private); the variable-coefficient menus retain
62,956 and 27,710 (1,152 and 586 wholly private). The true
three-anchor checks include 26,144 and 31,056 centered-final-pair
octets. All direct counts agree with reassembly using the exact
remaining original equation; the shared divisor membership is
independently checked against both actual lag values. These are
finite checks of the proof's channels, not numerical evidence of
concentration or of power excess.


The full-shell primitive-offset addition is checked independently in
[run 48833622165, job 150154343218](https://github.com/Su-long-ai/math/actions/runs/48833622165/job/150154343218),
with true raw slots \((4301,3289,5083)\), primitive modulus
\(14366628991\), and the three reduced periods
\(10793861,2924207,6539203\). All three raw pair scales are
nontrivial, and the winning reduced period satisfies the
claimed \(2/3\) logarithmic aperture by an exact integer-cube check.
