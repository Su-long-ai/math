# All prescribed two-pivot cells have root-scale many actual partners

**Uniform on the actual read order.** Fix the complete original
opposite transition \(E=((r,x),(z,w))\), at its original native
\(p>5\), \(p\mid t_0\). The second transition \(F=((s,y),(u,v))\)
and the fixed \(E\) already give both the literal forward-pivot
\(H_{01}\) and the literal same-eight-root reverse-pivot
\(H_{10}\) of the
[exact two-pivot transport](https://github.com/Su-long-ai/math/blob/020850a12f6d0914b97038844a10f045a5344680/notes/support-b09-reverse-pivot-product.md).
For every two prescribed **nonzero** field values \(h,k\),
simultaneously testing \(H_{01}=h,H_{10}=k\) leaves
\[
                  O_P(n M^{o(1)})                       \tag{1}
\]
actual remaining transitions, including \((h,k)=(1,1)\).
No second actual book is inferred once the opposite pair is
read. This is a positive **two-value cell upper**, not the
assertion that arbitrary positive scalar excess supplies
two such values. In particular the reverse pivot is tested
at the same old prime, not given a fictitious \(p\mid t_1\).

## 1. Frozen symbols and permissible projection cuts

Use the normalized depressed \(f(a)=a^3+\kappa a\),
\(Q(a,b)=a^2+ab+b^2+\kappa\). Work geometrically over
\(k_0=\overline{\mathbb F_p}\) (write \(k\) for the
prescribed reverse value only). The four fixed physical
scores \(f(r),f(x),f(z),f(w)\) are pairwise distinct,
their roots are regular, and the original vertical
\(W=\phi((r,x),(z,w))\) is live and nonzero.
The old score equality is
\[
 f(x)-f(r)=f(w)-f(z),\qquad
 g=f(z)-f(r)=f(w)-f(x)\ne0.
\]
The unread physical transition lies on
\[
                 f(v)-f(u)=f(y)-f(s).                   \tag{2}
\]
Its four coordinates are the actual field reductions,
and in the originals the right side is shifted by the
same exact \(t_0\). In the live part all relevant raw and
score pairs are noncoincident, and all the literal tested
phase factors are defined and nonzero.

In addition to \(\phi\)'s ordinary and switched determinant
formula from the cited note, put
\[
 \begin{aligned}
 A_0&=\phi((r,x),(s,y)),&
 \Phi&=\phi((z,w),(u,v)),&
 F_0&=\phi((s,y),(u,v)),\\
 B_0&=\phi((r,s),(x,y)),&
 B_1&=\phi((z,u),(w,v)),\\
 V_0&=\phi((z,u),(r,s)),&
 V_1&=\phi((w,v),(x,y)).
 \end{aligned}
\]
The two required equations are exactly
\[
        \frac{W F_0}{A_0\Phi}=h,\qquad
        \frac{V_0 V_1}{B_0B_1}=k.                        \tag{3}
\]
The two genuine transpositions (with all factors literal)
give
\[
 A_0B_0=(f(s)-f(r))(f(x)-f(r)),\qquad
 \Phi B_1=(f(u)-f(z))(f(w)-f(z)).                          \tag{4}
\]
For \(J=s-y,K=u-v\), using
\(D=f(s)-f(y)=f(u)-f(v)\) gives the exact equal-score
simplification
\[
 F_0=-\frac{D(J+K)(u-s)(v-y)}
             {JK(u+v-s-y)}.                             \tag{5}
\]
It follows directly by factoring the switched denominator
using \(f(u)-f(s)=f(v)-f(y)\) and the ordinary determinant
using \(D\). Either of \(D/J=Q(s,y)\) or \(D/K=Q(u,v)\)
may be used before taking an apparent diagonal limit.

The hypersurface (2) is geometrically integral: its
degree-three leading form is the smooth projective
Fermat cubic in four coordinates and cannot factor.
The forward function is nonconstant. For example on the
geometric divisor \(u=s,Q(y,v)=0,\ v\ne y\) (choose a
primitive line if pure) the forward vertical \(F_0\) has a
head zero, with nonzero ordinary determinant for generic
\(s\), and its switch denominator
\(-(v-y)f'(s)\) is nonzero. Both forward horizontal factors
are units generically there; \(s\) is free and provides
their nonzero quadratic leading coefficients to check this.
Thus the live joint fibre has dimension at most 2.

If an irreducible component projects in dimension at
most one to either raw pair \((s,y)\) or \((s,v)\), it is
already paid. Bounded-degree curves in either plane cost
\(O_P(n)\) actual raw pairs by slicing on a nonconstant
coordinate and using the original injective dictionary.
In the first case the remaining \((u,v)\) form one exact
nonzero binary cubic difference; in the second case the
remaining \((u,y)\) form one exact binary cubic sum
\[
           f(u)+f(y)=f(v)+f(s)-t_0 .
\]
A zero sum is excluded in the signed-injective private
bank, including the signed reflection; the fixed affine
normalization only requires clearing a fixed denominator.
Each nonzero sum/difference has \(M^{o(1)}\) lifts by its
true binary factorization. Effective degree bounds on the
live fibre after clearing fixed-degree denominators bound
the number and degrees of components and of these
projections uniformly. This proves (1) if no component
dominates both of the two named planes.

Suppose otherwise. With \(s\) now transcendental, choose
a geometric irreducible component of its generic
projective normalized curve over
\(\overline{k_0(s)}\). Both \(y\) and \(v\) are nonconstant
there: they were separately transcendental over \(k_0(s)\)
under the two dominant projections and remain so after
algebraic extension. All Laurent arguments below concern
this one curve with \(h,k\in k_0^\times\) fixed. They remain valid
for arbitrary local ramification; “order \(a\)” at a pole
of \(y=Y\) means the exponent relative to \(Y\), possibly
rational. When a later \(s\)-limit is taken, it is on
an algebraic residue curve over \(k_0(s)\), not a
second independently sampled root.

## 2. No pole of \(u\) or \(v\) with \(y\) finite

If \(y\to y_0\) is finite and either \(u\) or \(v\) has
a pole, both have the same pole, with \(v/u\to\rho\),
\(\rho^3=1\), by (2).

If \(\rho\ne1\), then \(\Phi\asymp u\): its leading
ordinary factor is the gap term, its head factor has
order \(u^3\) and its switched denominator order \(u^3\)
with nonzero primitive coefficient.
Rewriting (5) using \(D/J=Q(s,y)\) gives \(F_0=O(u)\)
even if \(y_0=s\). Thus (3) forces \(A_0\) not to have
a pole. The first relation (4) makes \(B_0\) not vanish,
whereas the second makes \(B_1\asymp u^2\).
Both reverse verticals are bounded: their denominators
have respective nonzero leading terms \((r-z)u^2\) and
\((x-w)v^2\). This gives reverse value tending to zero,
contrary to \(k\ne0\).

If \(\rho=1\), then \(K/J=Q(s,y)/Q(u,v)=O(u^{-2})\).
Formula (5) and the literal parallel switch give
\[
            F_0\sim-\tfrac32u^3,\qquad
            \Phi\sim-\tfrac32u^3.
\]
Indeed the fixed target switch has leading
\(2(w-z)u^2\), its head order three and ordinary
numerator \(3(z-w)u^2\). This is stable if the finite
\(D\) tends to zero. It follows that \(A_0\to W/h\).
The reverse verticals tend respectively to
\[
          -(r-s)Q(r,z),\qquad -(x-y_0)Q(x,w).
\]
The first old reverse denominator follows from (4);
the other tends to \(-2(f(w)-f(z))/3\).
Hence \(k\) forces \(x-y_0=C Q(s,r)\) with a fixed
nonzero constant \(C\in k_0\) (depending on \(E,h,k\)).
In particular \(y_0\asymp s^2\) at \(s=\infty\).
This is inconsistent with \(A_0((s,y_0))=W/h\):
as \(s\to\infty\) the ordinary determinant has
order \(s^4\), the head factor order \(s^3\) and
the switched denominator order \(s^5\)
(\((s-r)Q(y_0,x)\) dominates the other term).
Thus \(A_0((s,y_0))\asymp s^2\), a contradiction.
This expansion also certifies the rational denominator
at the claimed finite \(y_0\) is not identically zero.
Both cases prove the pole assertion.

## 3. The only possible infinity types above \(y=\infty\)

Use \(Y=y\to\infty\) and the same generic finite \(s\).
The forward source factor and the old reverse horizontal
are units with explicit leading values
\[
        A_0\to (r-x)Q(s,r),\qquad
        B_0\to (r-s)Q(x,r).                              \tag{6}
\]
So the order of \(\Phi\) must equal that of \(F_0\).
Let \(R=Q(r,z)Q(x,w)/(Q(r,x)Q(z,w))\ne0\).

### Unmatched growth scales

If \(u\) has order \(a>1\), \(v/u\to\rho\) with
\(\rho^3=1\). For primitive \(\rho\), (5) gives
order \(2+a\), whereas \(\Phi\) has order at most
\(\max(a,3-a)<2+a\): its ordinary component is a
gap of order \(a\) or \(Q(u,v)=D/(u-v)\) of order
\(3-a\); its head and switching orders \(3a\) cancel.
For \(\rho=1\) the gap \(K\) has order \(3-2a<1\).
Then (5) has order \(3a\).
If \(a<3/2\), the literal switch has order 3, from
\(uv(v-u)\), and \(\Phi\) has order \(5a-3<3a\).
For any allowed branch \(a\ge3/2\) the forward
unit condition requires \(\Phi\) of order \(3a\)
even if initial leading terms of its switch nearly
cancel. Transposition (4) then makes \(B_1\) a unit.
The first reverse vertical is a unit; the second has
order 1 (its leading ordinary term is \(Yv^2\) and
its switch order \(v^2\)). Thus the reverse has a pole.
No \(a>1\) survives.

If \(0<a<1\) is the order of \(u\), \(v/Y\to\rho\).
The actual \(\Phi\) has order \(2a\), because its
ordinary numerator is of order \(Y^2\), its head
\(Y^{3a}\), and its switch leading \((u-z)Q(v,w)\) of
order \(Y^{a+2}\). For primitive \(\rho\), (5) gives
order \(2+a\). For \(\rho=1\), \(v-Y\) has order \(3a-2\),
the midpoint difference in (5) has order \(a\), and
(5) has order \(3a\). Both exceed \(2a\).
No \(0<a<1\) survives.

### Bounded \(u\)

Suppose \(u\to u_0\) finite and \(v/Y\to\rho\).
For primitive \(\rho\), (5) has order 2 if \(u_0\ne s\).
The target \(\Phi\) is bounded unless \(u_0=z\):
its switched denominator then has the usual leading
\((u_0-z)v^2\) when \(u_0\ne z\).
If \(u_0=s\), the forward unit forces \(u-s\) of
order \(-2\), and \(\Phi,B_1,V_0\) are all units.
The primitive reverse tail \(V_1\) has order 2:
its ordinary determinant has leading
\((\rho^2-\rho)Y^3\), and its switch order 1 since
\(Q(Y,v)=(f(Y)-f(v))/(Y-v)=O(1/Y)\).
So the reverse has a pole. If \(u_0=z\), (3) forces
\(\Phi\) of order 2 while \(f(u)-f(z)\) decays.
Then \(B_1\) decays by (4), \(V_0\) is a unit
(the source gap-zero limiting chart has nonzero
\(f'(z)\)), and the same \(V_1\) of order 2 gives a
reverse pole. These eliminate all primitive branches.

If \(\rho=1\), set \(\ell=f(u)-f(s)\).
Then \(v-Y\sim\ell/(3Y^2)\), and (5) is
asymptotic to \(-2\ell/3\), including the case
\(u_0=s\) because \(v-Y\) is lower order than
\(u-s\) there. If \(\ell\) tends to zero, the
forward tends to zero: \(f(u_0)=f(s)\) is not
the fixed \(f(z)\), and the ordinary formula
makes \(\Phi\) a unit.
If \(u_0=z\), the forward requires \(\Phi\) a unit
but (4) makes \(B_1\) decay; both reversed verticals
are units and the reverse has a pole.
Thus in a potential surviving case
\(u_0\ne z\), \(\ell_0\ne0\); the literal \(\Phi\)
tends to \((z-w)Q(u_0,z)\), which must be nonzero.
The forward equation gives
\[
 f(u_0)-f(s)=C_h Q(s,r)Q(u_0,z),\qquad C_h\ne0.            \tag{7}
\]
The reverse tail tends to \(2g/3\) (both tails
parallel at scale \(Y\)); the reverse horizontal
target tends to \((z-u_0)Q(w,z)\). Together with
(6) the reverse requires, up to a fixed nonzero
constant, the residue
\[
 \frac{\phi((z,u_0),(r,s))}{(r-s)(z-u_0)}
 = (f(r)-f(z))\,
 \frac{ Q(s,r)/(r-s)-Q(u_0,z)/(z-u_0)}
 {(r-z)Q(s,u_0)-(s-u_0)Q(r,z)} .                          \tag{8}
\]
On any algebraic solution of (7), a place at
\(s=\infty\) has \(u_0\) of order 2 or \(1/2\)
relative to \(s\), by balancing orders of
\(u_0^3-s^3\) against \(s^2u_0^2\).
Bounded \(u_0\) or order 1 cannot balance, nor
any other order. At both allowed orders the
denominator in (8) is generically nonzero and
has order twice \(\max(1,\operatorname{ord}(u_0))\);
the numerator has order at most
\(\max(1,\operatorname{ord}(u_0))\).
Thus the residue in (8) tends to zero at s-infinity,
precluding \(k\ne0\). The check also ensures the
rational formula was legitimate at generic finite \(s\):
its denominator cannot vanish identically on a
solution of (7). No bounded \(u\) survives.

### Comparable \(u\), and the sticky reverse-value menu

It remains that \(u\sim aY\), \(a\ne0\), and
\(v/Y\to b\) with \(b^3-a^3=1\).
If \(b\ne0\), then \(\Phi\) has order 2:
its ordinary factor has order 2 with
\(Q(u,v)/Y^2\to(a^3-b^3)/(a-b)\ne0\),
its head order 3, switch order 3 with coefficient
\(ab(b-a)\ne0\).
Generically (5) has order 3, and it can attain the
required order 2 only if \(a-b=1\), so that \(J+K\)
has order zero. The midpoint order is then still 1
because \(b\ne0\); cancellation in the midpoint
without the gap-sum cancellation would only
increase the forward order. Hence necessarily
\[
 a=b+1,\qquad 3b^2+3b+2=0,\qquad
                      u-v-y=O(1)                       \tag{9}
\]
at this place. The ratio \(V_0/B_0\) tends to
\(-Q(r,z)/Q(x,r)\). The leading \(Y\) coefficients
of \(V_1\) and \(B_1\) are respectively
\[
 \frac{b(b-1)}{b^2+b+1}Q(x,w),\qquad
 -ab\,Q(w,z),
\]
using \(b^2+b+1=1/3\) and
\(a^2+ab+b^2=-1\). Thus
\[
              k=R\,\gamma_b,\qquad
                  \gamma_b=3(b-1)/(b+1).                \tag{10}
\]
For \(p>5\) the two values \(\gamma_b\) are distinct
and neither is 1 (the latter would require \(b=2\)
and then \(p\mid20\)).

If \(b=0\), then \(a^3=-1\) and (5) has order 3.
If \(v\) has a positive sublinear order \(c<1\),
the \(\Phi\) denominator is dominated by
\(-(v-w)Q(u,z)\) and \(\Phi\) has order \(3-c\),
so this case is impossible. Thus \(v\to v_0\)
finite. If \(v_0=w\), the same target switch has
order less than 2, and \(\Phi\) has order larger
than 3, giving zero forward value; hence
\(v_0\ne w\). Now \(V_0/B_0\to -Q(r,z)/Q(x,r)\);
the other vertical and reverse horizontal tend
respectively to \((w-v_0)Q(x,w)\) and
\(-(w-v_0)Q(w,z)\), the latter also following
from (4). Therefore
\[
                k=R,\qquad v\text{ finite}.             \tag{11}
\]
This exhausts every \(y\)-pole of the same normalized
curve. The distinction (9)/(11) is important; local
boundedness of a single tail at one place is not
enough without the common fixed reverse value.

## 4. Eliminate the whole sticky menu on a dominant component

The constants \(R,h,k\) do not change with the pole.
If \(k=R\), (10) is excluded at every \(y\)-pole
and (11) makes \(v\) finite at each one. By §2,
\(v\) then has no pole anywhere on the complete
normalized curve. It is constant, contrary to
dominance of the mixed \((s,v)\) plane.

Otherwise the nonconstant \(y\) has a pole, so (10)
holds for the **same** \(b\) at every pole of \(y\).
By (9), \(u-v-y\) is finite at all such poles and
by §2 elsewhere. It is constant on the complete
generic curve. Set \(U=u-a y,V=v-b y\); their
difference \(U-V=u-v-y\) is constant. At each
\(y\)-pole both have smaller pole order than \(y\).
If either still had a pole, both would have the same
leading sublinear term. After the cubic leading terms
cancel in (2), the next contribution
\(3(b^2 V-a^2 U)y^2\) strictly dominates the
quadratic and cubic remainders in that sublinear
scale. It is nonzero because
\(a^2-b^2=a+b=2b+1\ne0\) for \(p>5\)
(any vanishing would give \(p\mid5\)).
This contradicts (2).
Thus \(U,V\) also have no poles anywhere and are
constants \(\lambda,\mu\) on the geometric generic curve.

Now \(f(by+\mu)-f(ay+\lambda)=f(y)-f(s)\)
holds as a cubic polynomial in the nonconstant \(y\).
The quadratic coefficient gives \(b^2\mu=a^2\lambda\).
The linear one gives
\[
     3(b\mu^2-a\lambda^2)-2\kappa
                 =-3a\lambda^2/b^3-2\kappa=0.
\]
Since the right side determines \(\lambda^2\) over
the constant field \(k_0\), both \(\lambda,\mu\) lie
in \(k_0\). The constant coefficient would then
make \(f(s)\) constant, contradicting the
transcendental original source head. This settles the
second sticky alternative, so the two projections
cannot both dominate. The actual slicing and true
integer sums/differences in §1 prove (1).

## 5. Consequence and exact limit

For a list of \(J\) prescribed joint values assigned
to each **complete** original \(E\) before reading its
partner, the pair graph has
\[
              M^{o(1)}\, n U J
\]
edges on a marked \(U\)-dyad. The original complete
opposite pair determines the other real witnesses by
their nonzero exact scalar scores with subpower
ambiguity, so this is also an upper for original
full short boxes with that list, with all actual
holes kept. No list for the other forward marginal
can be substituted for this reverse-pivot list.
For flat top \(U\asymp n^2\), weight mass
\(\gg M^{-o(1)}(U/n)^4\) cannot concentrate in
\(J<n^{1-\epsilon}\) actual per-origin joint labels.
In particular double principal in **these two pivots**
is paid at \(nU\) per marked fixed \(t_0\), even
though (3) is only measured at its original prime.

[Exact genuine receiver regression](https://github.com/Su-long-ai/math/blob/3e78e253515db95aa3e24045237dedf64394aeb0/experiments/check_support_b09_two_pivot_fibre.js):
at \(p=67,\kappa=-1\) the original integer
\(t_0=16080\) true pair with \(E=(25,41;43,53)\) has
actual joint values \((1,29)\); the full clashing
roots are not substituted into the actual short
graph. For a second pure algebraic replay at
\(p=61\), both sticky coefficients from (10) are
present and checked against the final polynomial
coefficient test. The complete-field maxima in
these two enumerations are 57 and 29 respectively.
The proof is the geometric elimination followed by
the real integer binary divisor, not these samples.

The original positive-to-centered signed inference and
the arbitrary-set scalar eighth remain OPEN.


## 6. Balanced rational forecasts of the unread physical head

The same proof allows (3) with
\[
                 h=h_E(s),\qquad k=k_E(s),
\]
where both are fixed nonzero rational functions of bounded
degree in the **actual unread source head** \(s\), and each
has a finite nonzero limit at \(s=\infty\).
Their coefficients may be chosen from the fixed complete
original \(E\) and the original \((p,t_0)\); they are not
read from the second raw roots of \(F\).
Only finite defined nonzero forecast values are tested.
The conclusion remains \(O_{P,D}(nM^{o(1)})\) actual
partners, for one such bounded-degree forecast pair.
This includes degree-balanced rational functions of the
genuine head score \(f(s)\) whenever their limits are
nonzero.

Indeed a component dominating both planes once again
gives a geometric generic curve over
\(\overline{k_0(s)}\). At every curve pole with \(s\)
fixed, \(h_E(s),k_E(s)\) are nonzero constants for the
valuation. The primitive cases and unmatched growth
comparisons are literally unchanged. In the bounded
\(y\), parallel large-\(u,v\) case of §2, the formulas
now give \(x-y_0=C(s)Q(s,r)\) with \(C(s)\) a fixed
nonzero constant times \(h_E(s)k_E(s)\).
Both factors have unit limits at s-infinity, so
\(y_0\asymp s^2\) still contradicts
\(A_0((s,y_0))=W/h_E(s)\), a unit at s-infinity.
In the bounded \(u\) parallel case of §3, \(C_h(s)\)
in (7) has unit limit, so the two possible \(s\)-orders
of \(u_0\) remain \(2,1/2\). The residue (8) still
tends to zero, contradicting the unit limit of
\(k_E(s)\). These are the only two uses of a second
\(s\)-infinity valuation in the proof.

Every \(y\)-pole surviving §3 therefore forces
\(k_E(s)=R\) or \(k_E(s)=R\gamma_b\), as an identity
over \(k_0(s)\). If \(k_E(s)\) is nonconstant there
cannot be a dominant component at all, since \(y\)
would have no pole. If it is constant, §4 is unchanged.
The real projections and integer binary divisor
argument in §1 complete the stated upper.
This extension controls these structured endpoint
predictions; it does not treat an arbitrary score
table after seeing \(F\).


## 7. The sticky \(v\)-bounded branch also excludes pure source-plane dominance

For constant labels (3), and also the balanced rational
head forecasts of §6, there is no live component dominating
the original \((s,y)\) plane. The proof of (1) already
handles a component dominating **both** named planes;
in the putative remaining source-dominant component
only \(k=R\) in (11) can occur. On its generic
curve \(v\) has no pole by §§2–3, and the bounded-tail
leading forward coefficient at a \(y\)-pole gives
\[
             v(s)=w-C_h(s)Q(s,r).
\]
Here \(C_h\) is a fixed nonzero constant times \(h\);
it has unit limit at s-infinity also for the
forecasts of §6. Thus \(v(s)\) has order 2 at \(s=\infty\).
The entire geometric generic curve must be
\(f(u)+f(y)=f(s)+f(v(s))\), an integral plane cubic
by its nonzero right side (pole order six at s-infinity):
a linear component would have \(u=\lambda y+b\),
\(\lambda^3=-1\), then \(b=0\) from the quadratic
coefficient, impossible at the nonzero constant.

Choose an alternate \(u=\zeta\ne z\) with
\(f(\zeta)=f(z)\) on this whole curve. Then \(\Phi\)
has zero head and switch unit, since \(v(s)\) is
nonconstant. At s-infinity choose the pole-order-2
\(y\) root with \(v(s)/y\) a primitive cube root
(\(f(y)=f(s)+f(v(s))-f(z)\)). The \(A_0\) switch
is nonzero by its dominating \((s-r)Q(y,x)\).
Formula (5) has nonzero pole order 5 in \(s\)
at this branch: \(D,J+K,u-s,v-y\) have orders
\(6,2,1,2\), while \(J,K,u+v-s-y\) have orders
\(2,2,2\); the primitive phase ensures all their
stated leading terms are nonzero. Thus \(W F_0\)
does not vanish but \(h A_0\Phi\) vanishes,
contradicting the exact forward identity on the
whole generic curve. The receiver's actual source
chords therefore lie in a bounded-degree curve
in \((s,y)\). Fixed \(s\) then permits boundedly
many \(y\)'s outside the bounded vertical-component
list for that particular receiver; no free
conditioning on the exceptional heads is asserted.
