# Real curvature and full local branches on true elliptic jets

For the [same \(b=0\) degree-six singular elliptic chart](singular-elliptic-jet-square-contact-pitch.md), a real
quadratic range bound absorbs the loss from bad common numerator
primes. This gives the entire true regular square-contact count
\(O(M^\eta n^3)\) at \(Q=n^{1/2+\beta}\) whenever \(\beta>1/28\),
**without** a large-score or good-support condition. For arbitrary
\(\beta>0\) it gives a target-scale cut for all pairs in the same
actual denominator branch profile, and for broader explicit
denominator ranges. Pairs crossing distinct local branches at
small \(\beta\) remain open.

Use the true quadratic \(t(s)=t_0+b_1(s-\sigma)+a(s-\sigma)^2\)
and the notation \(g,H,J,d,L,u\) of the linked note. The actual
roots have absolute value \(O(M)\), so \(|s|,|t|\ll M\) and
\(|L|\ll M^3\); there is no lower bound on \(|L|\) here. Put
\[
 A_0=(J^2-H^2)(3J^2+H^2)\ne0,\quad
 C=(g,|A_0|),\quad d_H=(|H|,d),\quad d_R=d/d_H.
\]
These \(A_0,C\) are integer jet invariants, not input root sets.
The exact equation \(4Ld^3=g^3H(H^2+3J^2)\) and \((g,d)=1\)
give the whole \(p\)-part of \(d\) in \(d_H\) if \(p\mid H\):
for \(b=v_p(H)>0\), \(3v_p(d)\le b+{\bf1}_{p=3}\).
At \(p=3\) use \(v_3(H^2+3J^2)=1\); for all the other primes
on \(H\) that valuation is zero. Thus the two denominators
are coprime, \(d_H^3\mid3|H|\), and \(d_R^3\mid H^2+3J^2\).
In particular
\[
                   C d_R^3\mid |A_0|.                       \tag{1}
\]
This uses \((C,d_R)=1\), even when \(g\) has massive support in
the same two polynomial factors.

## 1. Actual pitch without a good-prime restriction

There is a single congruence class for the true \(s\)'s of
integer pitch \(B\) with
\[
         B\gg \frac{|H|\,|J|^{3/2}}{d_H}\sqrt{\frac g C}.
                                                               \tag{2}
\]
Here \(B\) is a multiple of the earlier integer \(B_0\) and can
be taken to have exactly its prime powers where \(p\nmid g\).
We give the prime-power comparison, so it is independent of
the number or size of any bad primes.

At \(p\mid g\) put \(e=v_p(g)>0\), so \(p\nmid d\) and
\(\sigma\) is integral. If \(p\mid J\) with \(b=v_p(J)\),
the quadratic coefficient has valuation
\(-e-3b-3{\bf1}_{p=2}\) and the linear coefficient valuation
\(-b-{\bf1}_{p=2}\). At \(r=v_p(s-\sigma)<
\lceil(e+3b)/2\rceil\) the quadratic term would be the unique
negative least valuation, so one can take this last exponent
as the new pitch. If \(p\mid H\) instead, the corresponding
quadratic coefficient valuation is
\(-e-2b-3{\bf1}_{p=2}+{\bf1}_{p=3}\), and the linear one is
\(-b-{\bf1}_{p=2}\). The same comparison gives pitch at least
\(\lceil(e+2b-{\bf1}_{p=3})/2\rceil\); this is at least
\(b-{\bf1}_{p=3}+e/2\). In each comparison the constant
term has nonnegative valuation. If \(p\nmid HJ\), the
linear coefficient is integral, **also at 2** since
both primitive coordinates are then odd. The exact valuation
of \(a\) is \(v_p(A_0)-e-3{\bf1}_{p=2}\), so take pitch
\(\lceil\max(0,e-v_p(A_0))/2\rceil\).
Combine these actual classes. Where \(p\nmid g\) keep the
earlier pitch with \(p\mid H\) exponent
\(\max(0,v_p(H)-v_p(d)-{\bf1}_{p=3})\) and \(p\mid J\)
exponent \(\lceil3v_p(J)/2\rceil\). For the product lower
use the real exponent \(3v_p(J)/2\), not a rounded exponent
plus another half (which would introduce one loss per prime).
The only fixed loss in (2) is harmless at 3.

At a large regular \(q\), none of the added pitch at a prime
of \(g\) can have \(q\) in it: if both \(q\mid g\) and \(q\mid B\), the exact
pitch enforces \(q\mid s\) and \(g^3\mid4L\) enforces
\(q\mid L\), hence \(q\mid z\). Consequently all exceptional
\(q\mid B\) at which a true regular pair can occur are still
ones covered by the previous \(H,J\) simple-root cases.
In particular their \(q^2\)-contact really multiplies their
existing \(q\)-pitch (at most two branches).

## 2. Full real diameter, not just the width of separate arms

Let \(W\) be the diameter of all the real \(s\) on the
given chart subject to the actual height bounds for \(s,t\).
One has
\[
                         W\ll \min(M,\sqrt{M/|a|}).           \tag{3}
\]
It is not enough to argue that a quadratic sublevel set is
a union of two short intervals: cross-arm pairs could have
large separations. The vertex value of this *particular*
quadratic is
\[
 t_{\rm vert}=t_0-\frac{b_1^2}{4a}
       =\sigma u\frac{5u^4-6u^2-3}{2(u^2-1)(3u^2+1)}.
\]
For \(|u|\le1/2\), the ratio in the last expression is
bounded and \(|\sigma|\ll |L|^{1/3}\ll M\), so
\(|t_{\rm vert}|\ll M\). For \(1/2\le|u|\le2\),
both \(b_1,t_0/M\) are bounded; if \(|a|\ge1/M\), again
\(|t_{\rm vert}|\ll M\), and otherwise the trivial diameter
\(O(M)\) is already enough. If \(|u|\ge2\), the fraction is
positive and \(a\) has the same sign as \(t_0=\sigma u\).
The parabola then has \(|t(s)|\ge|t_{\rm vert}|\) at every
real \(s\); existence of an actual point gives
\(|t_{\rm vert}|\ll M\). In all the nontrivial cases
\(|a(s-s_{\rm vert})^2|=|t(s)-t_{\rm vert}|\ll M\).
This bounds the **full** diameter in (3) with no need to
assign the two actual points to the same real arm.

Since
\(a=d A_0/(8g J^3 H^2)\), (2)–(3) give the useful bound
\[
 \frac W B\ll \sqrt M\,\frac{\sqrt{d_H}}{\sqrt{d_R}}\,
                                    \sqrt{\frac C {|A_0|}}
          \ \le\ C_1\,\frac{\sqrt{M d_H}}{d_R^2}.             \tag{4}
\]
A second uniform estimate is \(W/B\ll M/d_H^{13/2}\).
Indeed if \(|J|/|H|\in[1/2,2]\), (2) and \(d_H^3\ll|H|\)
give \(B\gg d_H^{13/2}\), and use \(W\ll M\). In the
complement \(|A_0|\gg|H|^4\gg d_H^{12}\), and
\[
     g\ll M\frac{d_H d_R}{[|H|(H^2+3J^2)]^{1/3}}
             \ll M d_R/d_H^2 .
\]
Use \(C\le g\) in the first inequality of (4) without
losing the \(H\)-bound. Thus
\[
 \boxed{\displaystyle
   W/B\ll\min\{\sqrt{M d_H}/d_R^2,\ M/d_H^{13/2}\}
                           \ll M^{15/28}.}                   \tag{5}
\]
The last step follows by splitting at \(d_H=M^{1/14}\).

For \(q\nmid B\), two distinct true \(q^2\)-matched triples
require \(Bq^2\le W\); for \(q\mid B\) the genuine \(t\)
matching still gives \(O(1+W/(Bq^2))\) partners at each of
a boundedly many such \(q\), by the exact local analysis of
the earlier note. Consequently \(W/B\ll M^{1/2+\beta-\xi}\)
for a fixed positive margin \(\xi\) suffices for the absolute
sixth-scale upper by the actual first-triple finite curve list.
In particular the **entire** shared regular square-contact
\(b=0\) branch is cut for \(\beta>1/28\). At smaller \(\beta\),
either \(d_H/d_R^4\le M^{2\beta-\xi}\) or
\(d_H\ge M^{(1-2\beta)/13+\xi}\) suffices with margin. The
inequalities do not assert any uniform extra smallness of
\(d_H\) for all genuine charts.

## 3. Every positive beta if the actual denominator profile is shared

There is another unconditional cut not requiring a condition
on the size or prime factors of \(d_H\). At a prime
\(p\mid d_H\) with \(d_1=v_p(d)>0\), one has \(e=v_p(g)=0\).
The normalized quadratic
\[
 Q_u(v)=1-\frac{u^2+1}{2u^2}v
                +\frac{(u^2-1)(3u^2+1)}{8u^4}v^2,\qquad
             t(s)=t_0 Q_u((s-\sigma)/\sigma)
\]
must have valuation at least \(d_1\), because \(t\) is
an actual integer and \(v_p(t_0)=-d_1\). For \(p>5\)
the normalized \(v\) is integral by the old \(H\)-pitch,
and this quadratic has unit discriminant \(-5/4\bmod p\).
Its at most two simple root classes modulo \(p^{d_1}\)
give an **additional** \(p^{d_1}\) in \(s\)-pitch within
each class. This does not assert that all integer points
choose the same root.

Here are the previously excluded small prime details.
At \(p=5\), the discriminant has valuation exactly one
since \(v_5(H)\ge3d_1\) and the coefficients differ from
\(1-v/2+3v^2/8\) by terms of valuation at least \(2v_5(H)\)
apart from the constant. If \(d_1\ge2\) there is no root
modulo 25 (the discriminant cannot be a square modulo 25).
Therefore this prime of \(d_H\) can be absorbed at cost
at most 5. At \(p=2\), \(v\) is integral and
\(8Q_u(v)\equiv 3v^2-4v+8\bmod16\); here
\(v_2(H)\ge3d_1\). The congruence has no root mod 16
(the even residues give 8 or 12 and the odd results
are odd), so \(2\nmid d_H\) whenever a genuine point exists.
At \(p=3\), \(v\in3^{-1}\mathbb Z_3\) by the old pitch;
write \(w=3v\). If \(Q_u(v)=1+b'v+a'v^2\), then
\(v_3(a')=1\), \(b'\) is a unit, and
\(3Q_u(w/3)=3+b'w+(a'/3)w^2\)
has unit discriminant modulo 3. Thus \(w\) lies in at
most two simple classes modulo \(3^{d_1+1}\). Because
\(s=\sigma(1+w/3)\) and \(v_3(\sigma)=v_3(H)-d_1\),
each such class has pitch \(3^{v_3(H)}\) on \(s\),
which gives at least the needed extra \(3^{d_1}\)
over the old one.

Partition the genuine integer points by these actual local
root choices at primes of \(d_H\), ignoring the harmless
5-part. There are \(O(M^\eta)\) profiles at polynomial jet
height. For **pairs in the same profile**, all \(s\)'s
are in one class of pitch at least \(B d_H/5\).
By (4), \(W/(B d_H/5)\ll \sqrt{M/d_H}/d_R^2\ll\sqrt M\).
For \(q\) coprime to this stronger pitch, \(q^2>M^{1/2}\)
by a power, so no distinct such match is possible.
If \(q\) divides it, \(q\gg M^{1/4}\) implies \(q>5\) and
\(q\mid B\) (a \(q\mid d_H\) already divides \(B\)).
The earlier \(H\)-prime calculation with \(t\) congruent
mod \(q^2\) actually lifts to \(q^{d_1+2}\) in \(v\),
so the additional \(q^{d_1}\) of the stronger pitch is
retained **as well as** the \(q^2\)-contact. The \(J\)-case
is coprime to \(d_H\) there and unchanged.
Only boundedly many jet-prime choices remain, with
\(O(1)\) completions each. Given the first actual triple
its profile is already known. The same first-triple
curve incidence and divisor-attached genuine marks therefore
give \(O(M^\eta n^3)\) for the entire same-profile sector
for **every** fixed \(\beta>0\).

Pairs in *different* profiles cannot be assigned the same
stronger class. At a good dividing prime where choices are
opposite, their scaled \(s\)-digits have the quadratic's
fixed sum modulo the denominator, rather than zero
difference. Counting all such pairs by the stronger
difference pitch (or applying the same-branch count to them)
would be invalid. No forced agreement of the local choices
or a generic arbitrary-curve selector is claimed.

[Exact regression](../experiments/singular_elliptic_curvature_and_denominator_checks.py)
checks the real vertex formula at imbalanced and comparable
jets, the common-bad-prime valuations, and the distinct
local integrality conditions at 2, 3, 5, and a split good
prime. The modular experiments are not evidence of a
global abundance of points on any curve.
