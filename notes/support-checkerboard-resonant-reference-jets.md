# Exact resonant-reference classification and a second jet on the actual checkerboard

The arbitrary scalar eighth moment remains **OPEN**. This note improves
the *local geometric relative fibre* for one fixed original recut; it
does not rederive the operator or supply a coherent signed lower. It
follows the actual coordinates, two poles and first leading Möbius
analysis of [the original two-recut mixed operator](https://github.com/Su-long-ai/math/commit/7ec4e54e).
[The main fixed-recut proof](https://github.com/Su-long-ai/math/commit/bd3336bde40872f4555b31555ee45382a9f955bd)
and its [independent exact check](https://github.com/Su-long-ai/math/commit/ca6456affe4aca68e88a679e1a0e39fe06de2e82)
already use a first-next-jet way to pay the bad reference sector in
the fixed-recut operator. Here we give the exact bounded reference menu, its converse
for jet compatibility, and a further jet excluding the remaining
dominance on the original signed-injective bank.

## 1. Setup and exactly which branch is left

Work in good characteristic \(p>5\), with \(f(z)=z^3+\kappa z\).
The two true first records in a fixed exact level \(t\ne0\), \(p\mid t\),
are \((a,b)\) and \((a',b')\). Their respective native gaps are
\((j,k),(J,K)\), endpoint sums \((A,B),(A',B')\), and within-record
common native scores \(g,g'\). The original affine raw bank is
injective modulo \(p\); for the final physical exclusion we also use
the original **signed score** mask: distinct actual roots have
distinct signed scores, and an actual chord does not consist of
two zero native scores. One may explicitly require disjoint images
of the positive and reflected score sets except possibly the
single zero root. All four gaps are live and nonzero. Assume
\(j\ne J,\ k\ne K\), and take a native relative label
\((H_*,V_*)\) with \(V_*\ne0\). The scores \(g,g'\) need not be
distinct at this point.

Let the candidate row \((c,d)\) have gaps \(r,s\), sums \(u,v\), and
its native common score \(h\). The additive condition is
\[
 (g-h)B_{j,k}(r,s)-(g'-h)B_{J,K}(r,s)=H_*,
 \quad B_{j,k}(r,s)=\frac r{j-r}+\frac k{k-s}.
\]
On the true live locus it is at most quadratic in \(s\) at fixed
\(r,h\), since \(k,K\) are distinct simple poles and \(h\ne g,g'\).
The candidate sums then each solve a quadratic, so a possible
two-dimensional joint fibre must dominate \(r,h\). At \(h=\infty\)
with \(r\) transcendental, apply the earlier two-pole argument.
The only possible leading branch is
\[
 jk=JK,\quad \lambda=K/j=k/J,\quad s_0=\lambda r.
\]
Indeed the leading additive relation has the zeros \(0,\infty\)
on both rational sides and poles \(j,J\) and \(k,K\); the leading
relative multiplicative relation forces a Möbius \(s_0(r)\).
Scaling forces the displayed equations, while inversion would
permute \(\{k,K\}\) to \(\{4K,4k\}\), impossible in the stated
characteristic. The leading relative multiplicative value in the
scaling case must equal \(\varphi(a',b')/\varphi(a,b)\) (the two
horizontal leading ratios multiply to \(1\), and the candidate
vertical phase cancels). We will not suppose that holding this
value gives any dominant component.

Use
\[
 B_0=\frac{jJ-r^2}{(j-r)(J-r)},\qquad
 D_s=\frac{(J-j)(r^2-jJ)}{\lambda(j-r)^2(J-r)^2}.
\]
Here \(B_{j,k}=B_{J,K}=B_0\) at \(s_0\), and \(D_s\) is the \(s\)
derivative of their difference there. It is nonzero for generic \(r\),
so the candidate branch is simple, with
\[
 s=\lambda r+\delta/h+O(h^{-2}),\qquad
 \delta=\frac{(g-g')B_0-H_*}{D_s}.                               \tag{1}
\]
This follows by writing \(h^{-1}\) times the original additive equation
and using formal Hensel at its simple root. It does not assume that the
apparent two roots remain distinct at every specialized \(r\).

## 2. First correction: an exact menu of at most twelve native rows

For a fixed source chord of gap \(j\) and sum \(A\), and a moving
candidate of gap \(r\) and sum \(u\), the leading \(\varphi\) coefficient
as \(u\to\infty\) is \(-3j u^3/[8(2j+r)]\). The relative first
correction of this individual phase after this normalization is
\[
 \frac{3r+2A-6Aj/(r+2j)}{u}.
\]
Consequently the relative two-port product at order \(h^{-1/2}\)
has coefficient proportional to
\[
 2(A-A')-\frac{6Aj}{r+2j}+\frac{6A'J}{r+2J}
 +c_0\left(2(B-B')-\frac{6BJ}{r+2J}+\frac{6B'j}{r+2j}\right),
 \quad c_0=\lim u/v,\quad c_0^2=\lambda .
\]
The same \(u\) occurs in the two horizontal ratios on one side,
and the same \(v\) on the other. Formula (1) starts at \(h^{-1}\),
so it contributes no term at this order. Since the poles are
distinct, the first correction vanishes identically **if and only if**
\[
 A=c_0 B',\qquad A'=c_0 B.                                     \tag{2}
\]
Under (2) the constant term cancels as well.

Both actual rows have equal native scores between their two chords.
By the identity \(4g=j(3A^2+j^2+4\kappa)\), and its three corresponding
forms, (2) yields the two exact relations
\[
 4(g-g')=-j(\lambda-1)\bigl((\lambda^2+\lambda+1)j^2+4\kappa\bigr)
       = J(\lambda-1)\bigl((\lambda^2+\lambda+1)J^2+4\kappa\bigr).      \tag{3}
\]
Thus for fixed first actual row, \(J\) is one of \(k,-j\), or a root
of the monic quartic
\[
 (J^2+kJ+k^2)(j^2-jJ+J^2)+4\kappa J^2=0.                       \tag{4}
\]
This is not merely an ambient \(O(p)\) count. Each nonzero choice
fixes \(\lambda=k/J,\ K=\lambda j\), and at most two possible
\(c_0\); then \(A',B'\) are specified by (2). This gives at most
twelve possible actual rows by raw injectivity, regardless of
\(g',p,t\). Conversely, for any such \(J\) and \(c_0\) that meet the
live nonzero/distinct flags, the two native chords reconstructed
from those gaps and sums have equal native scores: equating the
two formulas for \(g'\) in (3) is precisely the factored
condition \((\lambda-1)(j+J)
[(\lambda^2+\lambda+1)(j^2-jJ+J^2)+4\kappa]=0\).
They are exactly the algebraic first-jet-compatible menu, *not*
necessarily actual bank rows at the same exact \(t\) or genuine
two-dimensional exceptions.

## 3. Second correction: none of the live same-level pairs can dominate

Define \(P(j,A^2,r)\) as the \(u^{-2}\) correction of the **formal
log** of the normalized individual phase (log of a unit
\(1+\alpha/u+\beta/u^2\) means the coefficients
\(\alpha,\beta-\alpha^2/2\) only). Direct expansion gives
\[
 \begin{aligned}
 P(j,A^2,r)&=P_0(j,r)+\kappa P_{\kappa}(j,r)
    +A^2\left[-r/j+\frac{j+2r}{r+2j}
                      +2\frac{(r-j)^2}{(r+2j)^2}\right],\\
 P_0(j,r)&=-r^2/6-(7/3)jr+4j^2-9j^3/(r+2j),\\
 P_{\kappa}(j,r)&=28/3-4r/(3j)-12j/(r+2j).
 \end{aligned}                                                    \tag{5}
\]
For instance, the first three numerator coefficients, in descending
powers \(u^5,u^4,u^3\), are
\(3j/32,\ 9jr/32,\ (-3A^2r-j^2r+16j\kappa+10jr^2-4\kappa r)/32\).
The three denominator coefficients, in \(u^2,u,1\), are
\(-(2j+r)/4,\ A(r-j)/2,\
(A^2j+2A^2r-j^3-4j\kappa+4\kappa r+r^3)/4\).
These are from the original literal B09 determinants, not from
only their score approximation.

Since \(1/u^2=3r/(4h)+O(h^{-2})\) and similarly for \(v\), the
candidate correction at \(h^{-1}\) is
\[
 F(r)+Q_*(r)[(g-g')B_0-H_*]=0,                                  \tag{6}
\]
where the equality would be necessary for constant relative phase,
\[
 \begin{aligned}
 F(r)&=\frac{3r}{4}\bigl[(1-\lambda^3)
    (P_0(j,r)-P_0(J,r))+(1-\lambda)\kappa
    (P_{\kappa}(j,r)-P_{\kappa}(J,r))\bigr],\\
 Q_*(r)&=\frac{2(j-r)^2(J-r)^2}{(r+2j)(r+2J)(r^2-jJ)} .
 \end{aligned}
\]
Indeed (2) gives \(B^2=A'^2/\lambda,\ B'^2=A^2/\lambda\):
the center-square terms of the two log corrections then cancel
exactly; the remaining quadratic and \(\kappa\)-terms scale by
\(\lambda^3\) and \(\lambda\). The other contribution is (1)
times the derivative of the **leading** relative product in the
\(s\) variable, \((\lambda r+2K)^{-1}-(\lambda r+2k)^{-1}\).
Dividing this by \(D_s\) gives \(Q_*\). There is no
\(O(h^{-1/2})\) perturbation of \(s\), nor independent sign choices
in a repeated candidate sum; the formal log eliminates the
spurious product of the two first corrections.

At a root \(r^2=jJ\) the numerator \(B_0\) is zero. At least one
of its two roots is not \(-2j,-2J\), since otherwise \(J=-j\)
and \(5j^2=0\). It is neither \(j\) nor \(J\) since those gaps
are distinct and nonzero. At this root \(Q_*\) has a simple pole
and \(F\) is regular, so (6) forces \(H_*=0\). Then set \(r=0\)
in the rational identity (6): \(F(0)=0,\ B_0(0)=1,\ Q_*(0)=-1/2\),
giving \(g=g'\). These evaluations of a rational identity do
not require physically admissible records at \(r=0\) or at a
branch point.

If \(\lambda\ne1\), put \(D=\lambda^2+\lambda+1\). Relation (3)
now gives \(D j^2=D J^2=-4\kappa\). If \(D\ne0\), this forces
\(J=-j\) and \(\kappa=-D j^2/4\). But the coefficient of \(r^2\)
in the expansion at \(r=\infty\) of \(F\) is
\[
 \frac{(1-\lambda)(j-J)}4
       \left[-7D+\frac{4\kappa}{jJ}\right]
   =\frac{(1-\lambda)(j-J)}4(-6D)\ne0 .
\]
This contradicts (6), whose second term is already zero.
The only remaining cases are \(\lambda=1\), or the pure case
\(\kappa=0,\ \lambda^3=1\). Here \(c_0^6=1\). If \(c_0^3=1\),
(2) and the gaps show that the two new chord score pairs are
exactly those of \(b\) and \(a\) in that order. For \(\lambda=1\)
this is the literal swap; in the pure case the raw chords can
be scaled by \(c_0,c_0^{-1}\), with their scores unchanged.
Original bank score injection forces the same actual physical
swap, which would send \(t\) to \(-t\), impossible since the
two exact levels are equal and nonzero. If \(c_0^3=-1\), the
new chord score pairs are the reflected reversals of those of
\(b,a\); the original signed-score mask excludes these on the
live bank. For \(\lambda=1\) this uses oddness of the depressed
cubic, and for the pure case it uses \(f(c_0 x)=-f(x)\).
The physical conclusion disposing of these last cases is not a
claim of nonexistence on all algebraic reference pairs.

Thus on the original signed-clean fixed exact-level bank for
**every** two clean distinct-gap first rows and every actual
relative label, the joint candidate receiver is at most
one-dimensional. Without the signed-score mask, the at most
twelve exceptions of §2 still suffice. The first jet really
can survive on original data: with \(p=83,\ f(x)=x^3,\ t=-5229\),
take \((5,26,23,29)\) and \((27,6,40,34)\). These are eight
distinct positive roots inside \([1,41]\) on a signed-injective
inert bank, live in the literal horizontal and vertical
denominators and numerators. The gaps are opposite in both
lanes, and \(\lambda=59,\ c_0=15\) satisfy (2), yet \(g\ne g'\),
so the second-jet restriction excludes dominance.

A curve of the fixed degree here has \(O_D(\min(p,n))\) **physical**
points on the original bank: on each geometric component pick a
nonconstant original raw endpoint coordinate; it has at most
\(\min(p,n)\) represented residues, and each hyperplane fibre
meets the component in \(O_D(1)\) points. Isolated components
give only \(O_D(1)\). This follows after taking the bounded
degree live-open closure (or adjoining one inverse coordinate)
and does not require a characteristic-zero lift. It is
stronger than the ambient \(O_D(p)\) form when a legitimate
larger prime already marks a sparse bank. Summing over actual
levels, and the one fixed original mixed-mode fourth, use the
integrator's separate operator argument. This receiver alone
does not show that the scalar source forces a typical
nonprincipal coefficient.

## Regression

Run `python3 -B experiments/verify_checkerboard_resonant_reference_jets.py`.
It expands the actual rational phase through the required
second order, checks (3)--(6) and the menu signs over exact
fields, and verifies the eight-private first-jet survivor
together with the independent 52-row native sample.
