# Two scalable genuine same-prefix petal obstructions with original marks

These are actual examples against inferring a short exact affine
moment or relative-ratio law from **same-five-prefix petal pairing
and its separate original prime marks alone**. They use the
[unchanged crossed prefix and true three-petal source](https://github.com/Su-long-ai/math/blob/c22a5de8a/notes/native-prime-dispersion-crossed-five-root-prefix.md).
They are not counterexamples to the scalar eighth bound, do not
give a global \(n^{5+\delta}\) excess, and are **not** counterexamples
on the residual after all already available arithmetic cuts. The
heights are of orders \(n^4\) and \(n^3\), not the strongest
critical-height regime \(M\asymp n^2\).

Throughout \(f(z)=z^3\). Fix five distinct positive original roots
\((a,b,x;c,d)\), write \(G=f(a)-f(b),H=f(c)-f(d)\), and use
\[
 F=H-G+f(x),\qquad f(y)+f(u)-f(v)=F,\qquad
 t=G-f(x)+f(y)=H-f(u)+f(v).
\]
These are the genuine original signed quartets
\((a,b,x,y)\), \((c,d,u,v)\); \(t\) is nonzero on all retained
examples. Each example gives \(\gg n/\log n\) private actual
petals at **one** fixed prefix, with distinct exact \(t\)'s and
distinct original root-scale primes \(p\mid t\). The common
prefix is not copied into a new independently sampled record.

## 1. Cube case: no exact moment curve of degree below eight

Take \((a,b,x;c,d)=(15,2,16;10,12)\). The identities
\(9^3+15^3=2^3+16^3\) and \(1^3+12^3=9^3+10^3\)
give \(F=1\) and \(t=y^3-9^3\). Use the sign-transformed
[Mahler polynomial identity, *Note on Hypothesis K* (1936)](https://carmamaths.org/resources/mahler/docs/040.pdf):
\[
 y=9m^4,\quad u=1+9m^3,\quad v=9m^4+3m,\quad y^3+u^3-v^3=1.
\]
The last equality can also be verified by expansion; no heuristic
on representing integers as three cubes is involved. The same fixed-class prime number theorem used below gives
\(\gg X/\log X\) primes \(p\equiv2\bmod3\) in \([X,2X]\).
For each such large prime let \(m=p-1\). Then \(p\mid t\)
and the three actual hidden residues are \(9,-8,6\). With the five
fixed originals these are pairwise distinct even after signs
(\(p\) sufficiently large); since the cubic permutes \(\mathbb F_p\),
the same holds for their signed scores. Every old checkerboard
factor is genuinely live: the four original
\((B,N)\) switched-denominator/numerator pairs modulo \(p\) are
reductions of the nonzero integer pairs
\[
 (-4944,3201240),\quad (-4032,-7547904),\quad
 (-5610,-12468750),\quad (-3528,-32707584)
\]
for \((a,b) \to (x,y),\ (c,d)\to(u,v),\ (a,b)\to(c,d),\
(x,y)\to(u,v)\), respectively. All additive gap denominators and
the two horizontal native score differences are also nonzero
before reduction. Thus only finitely many primes are excluded
by live conditions.

For any fixed complete real reference petal at \(m_0\)
the two normalized relative raw ratios on another actual petal are
\[
 \frac{u(m)-u(m_0)}{y(m)-y(m_0)}=\frac{S_2}{S_3},
 \qquad
 \frac{v(m)-v(m_0)}{y(m)-y(m_0)}=1+\frac{1}{3S_3},\quad
 S_e=\sum_{i=0}^e m^{e-i}m_0^i .
\]
Their image is an irreducible plane cubic. Indeed these ratios
generate both \(S_2,S_3\), so the map has function field index
dividing \(\gcd(2,3)=1\); their projective map
\([S_2:S_3+1/3:S_3]\) homogenizes to degree three with no basepoint.
Thus a nonzero affine line meets at most three such mates and a
nonzero conic at most six. In particular neither a finite constant
relative pair nor a genuinely short affine/conic forecast is a
consequence of the two original marks.

For the two physical matching moments put
\(Y=x-y,U=x-u,V=x-v,\ Q_1=Y(V-U),Q_2=U(V-Y)\).
Here \(Q_1=81m^8-81m^7+O(m^5+m^4)\) and
\(Q_2=27m^4-45m\). Hence \(Q_1-Q_2^2/9\) has degree seven.
The function field index for the plane image divides
\(\gcd(4,7)=1\), and a generic affine line pullback has degree
eight, with no projective basepoint on homogenizing to degree
eight. Its irreducible exact plane degree is therefore eight.
Every nonzero curve of degree \(D<8\) meets at most \(8D\)
of the actual moment pairs. In particular a short moment
conic menu cannot cover this single real paired-petal family.

**Arithmetic caveat.** The value \(F=1=f(1)\) belongs to the
already affordable rational-root prefix sector. This example
only falsifies a conclusion from the shared prefix and native
marks **without** that extra trim.

## 2. Noncube case: no exact moment curve below degree six, but an old cross gap

Take \((a,b,x;c,d)=(60,50,45;6,7)\).
The taxicab equality \(5^3+60^3=45^3+50^3\) gives
\(F=-2\), \(t=y^3-5^3\). The sign-transformed **Werebrusov**
identity (see [the exact polynomial recorded in
*Mathematics of Computation*](https://www.ams.org/journals/mcom/2007-76-259/S0025-5718-07-01947-3/S0025-5718-07-01947-3.pdf))
gives
\[
 y=6m^3-1,\quad u=6m^2,\quad v=6m^3+1,\quad y^3+u^3-v^3=-2 .
\]
Thus the diagonal cubic is smooth and \(f(T)-F=T^3+2\) has no
rational root. This variant is not in the preceding cube-prefix
sector.

For native marks let \(\zeta^2+\zeta+1=0\),
\(\theta^3=(1+5\zeta)/6\), and split at rational primes of the
fixed Galois closure of \(\mathbb Q(\zeta,\theta)\).
Choose \(m\) reducing to \(\theta\). Then \(y\equiv5\zeta\)
and \(p\mid t\). Put \(\beta=6\theta^2\).
The directed new endpoints are \(5\zeta,\beta,2+5\zeta\), and
their score values are \(125,-144-90\zeta,-17-90\zeta\).
Together with the five rational fixed scores, all eight are
distinct even after signs in characteristic zero. The relevant
three-dimensional extension over \(\mathbb Q(\zeta)\) is real
algebraic data: \(\operatorname{Norm}((1+5\zeta)/6)=7/12\)
is not a rational cube, and \(\beta\) generates the same
cubic extension as \(\theta\). Hence expansions in
\(1,\beta,\beta^2\) verify that all literal phases are nonzero
there. For example the four actual switch denominators have
exact representatives
\[
 379125-45000\zeta,\quad
 (5-5\zeta)\beta^2+72\beta-360\zeta-72,\quad
 15282,\quad -2\beta^2+(-45\zeta-161)\beta+2025\zeta-855 .
\]
The regression expands and verifies the four corresponding
nonzero numerators as well, and the live raw gaps. Remove
the finitely many primes dividing the resulting nonzero
norms and the constants in the phase formula.
The prime number theorem for a fixed splitting class
([Chebotarev as stated by Serre, Théorème 1 and (9)](https://www.numdam.org/item/PMIHES_1981__54__123_0.pdf))
gives \(\gg X/\log X\) eligible primes in \([X,2X]\).
For each pick an integer lift \(m\in[X,3X]\);
the same integer \(m\) can be attached to only \(O(1)\)
such primes since its true nonzero \(t\) has polynomial height.
Discard repeats keeping a constant fraction.

With the same moment conventions, \(Q_1=36m^6-36m^5
-270m^3+276m^2-46,\ Q_2=12m^2-90\).
The polynomial \(Q_1-Q_2^3/48\) has degree five; by
\(\gcd(5,2)=1\) the map to moment coordinates is birational
and the exact plane image has degree six. Thus no affine
line, conic, or other curve of degree below six can contain
this actual moment family; a degree-\(D<6\) curve hits at
most \(6D\) parameters. The relative ratios at fixed
first petal are
\[
 \frac{\Delta v}{\Delta y}=1,\qquad
 \frac{\Delta u}{\Delta y}=
        \frac{m+m_0}{m^2+mm_0+m_0^2}.
\]
The second is strictly decreasing for positive \(m\); hence
one ratio is fixed but two short exact ratio lists cannot
cover the family. This does not assert the two-ratio cubic
nonlinearity of §1 for this variant.

**Separate arithmetic caveat.** Here there is the actual fixed
cross gap \(v-y=2\), which is itself globally affordable:
fix \(y\) and the four outer anchors \(a,b,c,d\), hence
\(v\); the remaining two actual roots \(u,x\) have fixed
exact nonzero score difference by the equality above and
are divisor-thin. Exact \(t\) then has divisor-many marks.
Thus this variant bypasses the cube-prefix trim, but may
be removed by the old fixed cross-gap cut at \(Ln^5\).
No counterexample after *all* such cuts is claimed.

## 3. Genuine global privacy, cross-nativity, and scale

For either family the selected actual roots are distinct as
integers: the three polynomial branches are strictly increasing
on the positive parameter range and have different residue
classes (modulo \(9\) in the first construction, using
\(m\equiv1\bmod3\), and modulo \(6\) in the second).
For each candidate \(p\), the fixed finite set of its own
eight signed scores is known. At most \(O(1)\) other parameters
in the chosen interval can have any petal root collide with
it modulo \(p\): each test \(f(R(m'))=c_0\) for a fixed
signed score residue \(c_0\) is a nonzero polynomial of
bounded degree and parameter intervals have length \(O(p)\).
Draw
the directed graph of these conflicts and retain an independent
set of constant relative size in its undirected symmetrization
(average degree bounded). This makes each marked row clean
against the **whole** retained petal dictionary at its own
actual prime, not just against one retested partner.
Also, if another selected \(t_{m'}\) were divisible by \(p\),
its \(y(m')\) would have the same native score as the
own \(y(m)\), an already excluded conflict.
The measuring primes are thus genuinely nonnative on all
other retained petals.

To make the prime scale \(p\asymp n\) rather than include
an incidental logarithmic density factor, pad the actual
root dictionary by unused small positive roots from an
interval of length \(C X\). At each selected prime avoid
the finitely many residues whose signed cube score hits
any root in its marked row. This forbids \(O_C(1)\) integers
per selected prime, hence \(O_C(X/\log X)\) altogether.
There remain enough roots to take \(n\asymp X\); collisions
among dummy roots do not remove any marked genuine root.
The petal roots are too large to collide exactly with that
interval for large \(X\), and the five fixed roots are
separately omitted from the padding choices. This yields
the claimed old literal bank, actual pairwise-private
petals, and heights \(M\asymp n^4\) and \(n^3\),
respectively. The marked roster of one prefix has order
\(n/\log n\), not scalar-eight excess.

## 4. Uniformly sparse low-degree hits at the *other* actual primes

The same degree arguments work over the algebraic closure of
every sufficiently large observing field. In the first case
\(Q_2\) and \(Q_1-Q_2^2/9\) still have coprime degrees \(4,7\);
in the second, \(Q_2\) and \(Q_1-Q_2^3/48\) still have coprime
degrees \(2,5\). Hence the corresponding plane image degrees
are still eight and six, respectively. This does not use
rational reconstruction from one mark. A nonzero native
polynomial of degree \(D<8\) or \(D<6\), respectively, pulled
back along the parametrization, is a nonzero one-variable
polynomial of degree at most \(8D\) or \(6D\). Because the
actual parameter interval has length \(O(p)\) for every
original observing \(p\), each field root allows only \(O(1)\)
actual selected recipients. Thus **any first-pivot-adaptive
native conic** hits only \(O(1)\) of the real petals at its
own measuring mark, even among recipients carrying their
own different nonnative primes. A subpower-size native curve
menu of the indicated degrees has hit fraction \(O(L/W)\)
on the unit-weight roster of size \(W\asymp n/\log n\).

In the Mahler case the relative ratio image likewise stays
a plane cubic over the measuring prime, by the coprime
degrees of \(S_2,S_3\). The dead denominator
\(m^4-m_0^4\) has only \(O(1)\) parameter residues and can be
separately excluded. A native affine or conic ratio menu has
only divisor-scale hits. This reinforces the purely
source/mark obstruction, not an assertion about the
untrimmed critical-height scalar problem. Both preceding
arithmetic caveats continue to apply.

## Regression

Run `python3 -B experiments/verify_native_polynomial_petals.py`.
It tests the identities and literally replays distinct
true native prime choices, signed-bank cleaning, cross
nondivisibility, and the exact low-degree forecast failures.
The asymptotic count is the fixed-class theorem plus the
bounded-conflict argument, not finite extrapolation.
