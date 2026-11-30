# True prime-square contact on singular elliptic jets

This improves the actual small-denominator estimate on the
[\(b=0\) rational singular jet of degree six](singular-one-place-elliptic-degree-six.md).
There is a new square-root gain from the **common jet numerator**.
Moreover the native square contact of two true regular triples
multiplies the useful jet pitch, including when the native prime
divides either primitive jet coordinate. In the high-score,
controlled-support range this gives an absolute sixth-scale cut;
there is no uniform estimate for arbitrary singular jets.

Write \(s=x+y,\ t=x-y\) on the genuine pure cubic curve
\(z^3+s(3t^2+s^2)/4=L\), with the quadratic jet
\[
 \sigma=gH/d,\quad t_0=gJ/d,\quad
 (H,J)=(g,d)=1,\quad g,d>0,\quad u=J/H,\qquad
 4Ld^3=g^3H(H^2+3J^2).
\]
Both \(H,J\) are nonzero and \(u^2\ne1\) since the chart has degree
six. The actual real signed roots have absolute values \(O(M)\).
Here \(D\) in the incidence theorem denotes only an auxiliary
degree bound; \(L\) is the genuine score of this pair of triples.
Use the normalized difference \(\delta_s=(s-\sigma)/\sigma\).
The exact quadratic identity is
\[
 \frac{t(s)}{t_0}=1-\frac{u^2+1}{2u^2}\delta_s
         +\frac{(u^2-1)(3u^2+1)}{8u^4}\delta_s^2 .
                                                               \tag{1}
\]
For later use write \(t=t_0+b_1(s-\sigma)+a(s-\sigma)^2\) as
in the jet note. The coefficient of \(\delta_s^5\) in
\(-z^3/\sigma^3\) is \(3(a\sigma)^2/4\); coefficients of
degrees zero to two are zero, and all remaining coefficients
are integral at primes where \(2,3,u\) are units. This follows
by substituting the exact quadratic into the pure score.

## 1. Common numerator primes and actual root valuations

Let \(G_*\) be the part of \(g\) supported at primes
\[
 p\nmid 6 H J (J^2-H^2)(3J^2+H^2).
\]
Take \(p^e\Vert G_*\) and write \(r=v_p(s-\sigma)\). We have
\(v_p(\sigma)=v_p(t_0)=e,\ v_p(a)=-e,\ v_p(b_1)\ge0\).
For \(r<e\), the quadratic term of \(t(s)\) is the unique
least-valued term, and the fifth-degree term in the
normalized \(z^3\) is likewise the unique least-valued term.
Consequently
\[
                  v_p(t)=2r-e,\qquad v_p(z^3)=5r-2e.
\]
Both \(t,z\) are actual integers. Thus \(r\ge e/2\) and
\(r\equiv e\pmod3\). Equivalently \(r=e-3j\) with
\(1\le j\le\lfloor e/6\rfloor\). In this branch
\[
 v_p(s)=e-3j,\qquad v_p(x)=v_p(y)=e-6j,\qquad
 v_p(z)=e-5j\ge1 .
\]
Indeed \(s,t\) have unequal valuations and \(2\) is a unit.
For \(r\ge e\), all of \(s,t,z\) have valuation at least
\(e\). In particular \(v_p(z)\ge1\) in **every** branch.
For all actual integer points one has
\[
 s\equiv\sigma\pmod{G_s},\qquad
 G_s=\prod_{p^e\Vert G_*}p^{e-3\lfloor e/6\rfloor}
                              \ \ge\ \sqrt{G_*},
 \qquad
 \prod_{p^e\Vert G_*}p^{e\bmod6}\mid x,y,z .                    \tag{2}
\]
Congruence with a rational value means its genuine integral
local residue. These conclusions assert no divisibility at
excluded bad primes.

The old CRT pitch from \(H,J\) can be taken to be the exact
integer
\[
 B_0=\prod_{p\mid H}p^{\max(0,v_p(H)-v_p(d)-{\bf1}_{p=3})}
      \prod_{p\mid J}p^{\lceil3v_p(J)/2\rceil}.
\]
It is coprime to \(G_s\). All actual \(s\)'s are therefore in
a single class modulo \(B=B_0G_s\); in particular
\[
     B\gg |L|^{1/3}\frac{\sqrt{G_*}}{g}
           \gg \frac{|L|^{1/6}}{\sqrt{g/G_*}}                 \tag{3}
\]
by \(g^3\mid4L\). The first bound uses the earlier pitch
\(B_0\gg|L|^{1/3}/g\). The all-integer point count is still
only \(O(1+M/B)\), not uniformly divisor-sized.

## 2. Regular true square contact

Assume that two distinct actual ordered points of this same
curve have corresponding roots congruent modulo a band
prime \(q^2\), with \(q>5\) and all six true roots \(q\)-units.
For the pure cubic the latter follows from the actual
regular derivative cut. A permutation fixed for the curve
can be applied to both triples; no matching in a different,
unrelated coordinate order is assumed. Thus \(s'\equiv s\)
and \(t'\equiv t\pmod{q^2}\) are **actual** congruences.
Equal \(s\) gives the same \(t\) and same real cube root
\(z\), so \(s'-s\ne0\).

If \(q\nmid B\), the actual pitch of this difference is
\(Bq^2\); in particular \(Bq^2\) larger than the true \(s\)
difference range is impossible. If \(q\mid G_s\), there is
no such regular point by \(q\mid z\) from (2). Suppose instead
that \(q\mid B_0\). There are only \(O(1)\) such primes in the
band \(Q\asymp M^{1/4+\beta/2}\) when jet heights are polynomial.
Nevertheless the \(q\)-portion of the new pitch is **still
available** once the actual congruence of \(t(s)\) is used.

### A prime q dividing J

Write \(b=v_q(J)>0,e=v_q(g)\). The denominator \(d\) and
\(H\) are \(q\)-units by the exact jet equation. Then
\[
 v_q(\sigma)=e,\quad v_q(t_0)=e+b,\quad
 v_q(b_1)=-b,\quad v_q(a)=-e-3b .
\]
Integrality of \(t(s)\) gives \(r\ge\lceil(e+3b)/2\rceil\):
if not, the quadratic term is uniquely negative and smaller
than the linear term. If \(e>0\), then \(q\mid s,L\), hence
\(q\mid z\) from the exact score, a contradiction. Thus \(e=0\).
Our actual row \(s\equiv\sigma\pmod q\) and
\(L\equiv\sigma^3/4\pmod q\) show that if \(q\mid t\) then
\(q\mid z\). In particular \(t\) is a unit. This forces \(b\)
even and \(r=3b/2\): the constant and linear terms have
positive valuation, and the quadratic term must be a unit.
With \(s=\sigma+q^{3b/2}v\), the polynomial \(t(s)\) now has
unit quadratic coefficient, and its constant and linear
coefficients vanish modulo \(q\). At actual solutions \(v\)
is a unit, so each congruence \(t(s')\equiv t(s)\bmod q^2\)
gives at most two simple residue classes for \(v'\bmod q^2\)
by the elementary simple-root lift. They **multiply** the
existing \(q^{3b/2}\) pitch by \(q^2\).

### A prime q dividing H

Now write \(b=v_q(H)>0,\ e=v_q(g),\ d_1=v_q(d)\); \(J\)
is a unit. If \(e>0\), \(d_1=0\), the earlier pitch puts
\(q\mid s\), and the jet equation gives \(q\mid L\), again
forcing \(q\mid z\). Hence \(e=0\). The jet equation gives
\(b-3d_1=v_q(L)\ge0\) and the actual \(s\)-pitch of \(q^{b-d_1}\)
forces \(q\mid s\). Regularity of \(z\) therefore requires
\(b=3d_1\), in particular \(d_1>0\). Use \(v'=\delta_{s'}\)
in (1); it is integral locally, and \(v_q(t_0)=-d_1\).
The normalized quadratic in (1) reduces to
\[
                   1-v'/2+3(v')^2/8\pmod q
\]
with discriminant \(-5/4\), a unit since \(q>5\).
The actual congruence \(t(s')\equiv t(s)\pmod{q^2}\)
therefore asks for at most two simple residue classes
of \(v'\) modulo \(q^{d_1+2}\): its right side in (1)
is zero modulo \(q\), and any root lifts uniquely.
Since \(s'=\sigma(1+v')\) and \(v_q(\sigma)=b-d_1\),
this adds **at least** \(q^2\) to the previous \(q\)-pitch.

Combining with the other jet primes gives, for each
exceptional \(q\mid B_0\), at most \(O(1+M/(Bq^2))\)
actual \(s'\)'s once one source point is given. This is a
count, not the false assertion that both local branches
of the quadratic must have the same class as the source.

## 3. A target-scale high-score stratum

Assume \(M\asymp n^2,\ Q=n^{1/2+\beta}\) with fixed
\(\beta>0\) as in the genuine depth-two branch, and
\[
 |L|\ge M^{3-\epsilon},\qquad g/G_*\le M^\tau,\qquad
                     \epsilon/6+\tau/2<\beta
\]
with strict margin. By (3) \(Bq^2\gg
M^{1+\beta-\epsilon/6-\tau/2}\) uniformly on the band.
There are no distinct matched points for \(q\nmid B\);
if a regular \(q\mid B\) remains it is one of the boundedly
many divisor-attached \(q\mid B_0\), each with \(O(1)\)
actual completions by the preceding two cases.
The true own prime \(p\) then attaches to the already known
nonzero actual matched gap. This costs no free \(Q\) or \(P\).

For the entire stratum use the
[geometric finite list](one-place-elliptic-triple-incidence.md)
of bounded-degree one-place genus-one images after one
actual source triple. Its exceptional first triples cost
\(O(M^\eta n^3)\) globally by the already established
nonzero binary-score completion. A nonrational geometric
curve has only boundedly many rational points by conjugate
intersection, and a rational one with no polynomial-height
jet via interpolation already has only boundedly many
actual points, as in the original degree-six note. Each
boundedly many remaining rational oriented charts can be
counted as above. Consequently this **entire** high-score,
controlled-support shared \(b=0\) jet stratum contributes
\(O(M^\eta n^3)\) genuine prime-square matched six-root records.
It does not require fixed \(j=0\) squareclass, nor impose an
artificial \(q\)-unit hypothesis on the jet denominator.
The small-score, bad-common-support, and \(b\ne0\) cases
remain open, as does the relevance of shared curves to
unrestricted generic six-root collisions.

[Exact local regression](../experiments/singular_elliptic_jet_square_pitch_checks.py)
tests the normalized jet, the valuation branches, and the
two different prime-square lifts. Local tests are not
assertions that all formal residues extend to global
integer points.
