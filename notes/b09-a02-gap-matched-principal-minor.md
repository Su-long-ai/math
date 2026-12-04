# B09/A02 parallel-ladder principal minor — fixed-gap and vertically gap-matched branches

**Branch:** `research/b09-a02-gap-matched-principal-minor-20261204`  
**Status:** PROVED two gap-rigid subbranches of the new antisymmetric B09 principal-minor problem. The unrestricted one-power theorem remains OPEN on the genuinely gap-moving branch.

This note continues the exact antisymmetric renormalization
[
arphi(c,d)=d(c)	heta(c,d),qquad arphi(d,c)=-arphi(c,d),
]
for the literal B09 quotient phase.  On a parallel ladder
[
d(b)-d(a)=d(b')-d(a')=D
e0
]
the principal holonomy condition is exactly
[
oxed{
arphi(a,b)arphi(a',b')
-
arphi(a,a')arphi(b,b')
=0.
}
	ag{1}
]

The current global target is to show that, for one fixed clean first transition
(a	o b), only (O(M^{o(1)}n)) root-private second transitions can satisfy
(1), unless a paid exceptional carrier occurs.

This checkpoint proves something narrower but useful:

1. if all four chord states have one common ordinary gap, the principal branch has only (M^{o(1)}) physical partners, with no new exceptional carrier;
2. if the second transition preserves the two first-transition gaps vertically,
   [
   j(a')=j(a),qquad j(b')=j(b),
   ]
   then outside one fixed bounded-degree exceptional first-transition carrier there are only (O_P(1)) residue partners, hence (O_P(1)) physical partners on the root-injective core.

Therefore any polynomial principal population outside a bounded-degree carrier must make at least one ordinary-gap coordinate genuinely move.  This is exactly the branch on which the new eight-gap outside-mask private-prime structure can act.

Throughout
[
P_kappa(X)=X^3+kappa X,
qquad
Q_kappa(x,y)=x^2+xy+y^2+kappa,
]
and all finite-field statements are on the usual clean chart, in odd characteristic outside the fixed coefficient/denominator prime set.

---

## 1. Gap-sum coordinates

For a physical chord
[
c=(x,y)
]
write
[
j=x-y,qquad s=x+y.
]
Then
[
Q_kappa(x,y)
=
rac{j^2+3s^2+4kappa}{4}
	ag{2}
]
and its exact cubic score is
[
oxed{
d(c)
=
P_kappa(x)-P_kappa(y)
=
rac{j(j^2+3s^2+4kappa)}4.
}
	ag{3}
]

For two chords (c=(j,s)), (e=(k,t)), the antisymmetric B09 kernel is the literal rational function
[
arphi(c,e)
=
rac{jQ_kappa(e)-kQ_kappa(c)}
{mu(c,e)},
	ag{4}
]
where (mu(c,e)) is the symmetric switched B09 factor from the integrated antisymmetric-kernel checkpoint.

No denominator is frozen and no scalar variable is replaced below.

---

## 2. Exact fixed-gap normal form

Assume two chords have the same nonzero ordinary gap:
[
c_s=(j,s),qquad c_t=(j,t).
]

A direct substitution into the literal switched phase gives
[
mu(c_s,c_t)
=
-rac{
6j(s+t)
}{
4kappa+3j^2+3j(s+t)+s^2+st+t^2
}
	ag{5}
]
on the clean chart.

The antisymmetric kernel therefore simplifies to
[
oxed{
arphi(c_s,c_t)
=
rac{s-t}{8}
left(
s^2+st+t^2
+3j(s+t)
+3j^2+4kappa
ight).
}
	ag{6}
]

Define the one-variable cubic potential
[
oxed{
F_j(S)
=
S^3+3jS^2+(3j^2+4kappa)S.
}
	ag{7}
]
Then (6) is exactly
[
oxed{
arphi(c_s,c_t)
=
rac{F_j(s)-F_j(t)}8.
}
	ag{8}
]

Thus, on one fixed ordinary-gap fibre, the genuinely nonlinear B09 kernel becomes an exact difference kernel.  This is a special degeneration of the full (arphi=N/mu); it is not being asserted off the fixed-gap fibre.

---

## 3. Principal minor factorization on one common gap

Suppose the four ladder chord states
[
a=(j,s_0),quad
b=(j,s_1),quad
a'=(j,s_2),quad
b'=(j,s_3)
]
all have the same nonzero ordinary gap (j).

Using (8), the principal minor (1), multiplied by (64), is
[
egin{aligned}
&[F_j(s_0)-F_j(s_1)]
 [F_j(s_2)-F_j(s_3)]\
&qquad-
 [F_j(s_0)-F_j(s_2)]
 [F_j(s_1)-F_j(s_3)].
end{aligned}
]
For arbitrary scalars (A,B,C,D),
[
(A-B)(C-D)-(A-C)(B-D)
=
(A-D)(C-B).
]
Hence
[
oxed{
64,mathrm{Minor}
=
igl(F_j(s_0)-F_j(s_3)igr)
igl(F_j(s_2)-F_j(s_1)igr).
}
	ag{9}
]

Therefore every principal cell on this branch satisfies
[
oxed{
F_j(s_3)=F_j(s_0)
quad	ext{or}quad
F_j(s_2)=F_j(s_1).
}
	ag{10}
]

This factorization is exact and uses the literal B09 phase.

---

## 4. Physical count on the common-gap branch

Fix the clean first transition (a	o b).

Equation (10) is a cubic equation in the candidate sum (s_3), or a cubic equation in (s_2).  Hence over the algebraic closure there are at most three residue values on either side.

On the first-prime/root-scale injective physical core, a fixed residue sum together with the fixed nonzero gap (j) determines the two ordered chord roots:
[
x=rac{s+j}{2},
qquad
y=rac{s-j}{2}.
]
Thus one side of the candidate second transition has only (O_P(1)) physical possibilities.

The same-transition condition
[
d(b')-d(a')=D
	ag{11}
]
then fixes the exact nonzero cubic score of the remaining chord.  The standard binary cubic-difference divisor theorem gives only
[
M^{o(1)}
]
physical realizations of that fixed score.

Consequently
[
oxed{
	ext{one common ordinary gap on all four chord states}
Longrightarrow
M^{o(1)}
	ext{ principal physical partners}
}
	ag{12}
]
for one fixed clean first transition.

So a polynomial principal population cannot be supported on the completely gap-locked subbranch.

---

## 5. Vertically gap-matched second transitions

Now allow two different first-transition gaps:
[
a=(j,s),qquad
b=(k,t),
qquad
j,k
e0.
]
Consider only second transitions preserving the two gaps in their vertical positions:
[
a'=(j,u),qquad
b'=(k,v).
	ag{13}
]

The equality of transition levels
[
d(b)-d(a)=d(b')-d(a')
	ag{14}
]
uses (3) and cancels all constant and (kappa)-terms.  It becomes the exact conic equation
[
oxed{
E_{j,k;s,t}(u,v)
:=
j(u^2-s^2)-k(v^2-t^2)
=
0.
}
	ag{15}
]

Equivalently,
[
ju^2-kv^2
=
js^2-kt^2.
	ag{16}
]

If
[
oxed{
js^2-kt^2
e0,
}
	ag{17}
]
then (15) is an irreducible affine conic over the algebraic closure.

---

## 6. The denominator-cleared principal equation is a second bounded-degree curve

Let
[
Phi_kappa(j,k,s,t;u,v)
]
be the numerator obtained after substituting (13) into
[
arphi(a,b)arphi(a',b')
-
arphi(a,a')arphi(b,b')
	ag{18}
]
and clearing/cancelling the fixed B09 denominators.

Because the literal (arphi) is a fixed bounded-degree rational function,
[
oxed{
Phi_kappa
in
mathbf Z[kappa,j,k,s,t,u,v]
}
	ag{19}
]
has bounded degree.

For fixed ((kappa,j,k,s,t)), a positive-dimensional family of vertically gap-matched principal partners can occur only if the irreducible conic (15) divides
[
Phi_kappa(j,k,s,t;,cdot,,,cdot,).
	ag{20}
]

Divisibility of one bounded-degree polynomial by the fixed quadratic (15) is itself a bounded-degree algebraic condition on the first-transition parameters.  Concretely, reduce (Phi_kappa) modulo (E_{j,k;s,t}); all coefficients of the remainder must vanish.

Therefore there exists a finite family of bounded-degree coefficient polynomials
[
Xi_{kappa,
u}(j,k,s,t)
]
such that
[
E_{j,k;s,t}midPhi_kappa
quadLongrightarrowquad
Xi_{kappa,
u}(j,k,s,t)=0
 	ext{for every }
u.
	ag{21}
]

It remains to verify that these coefficient polynomials are not all zero for the fixed cubic.

---

## 7. The common-component exceptional carrier is proper for every fixed (kappa)

The following three exact test points lie on their corresponding conics (15):
[
egin{array}{c|cccc|cc}
&j&s&k&t&u&v\ hline
W_1&1&1&2&1&7&5\
W_2&1&1&2&2&5&4\
W_3&1&3&2&1&5&3.
end{array}
	ag{22}
]

Indeed
[
j(u^2-s^2)=k(v^2-t^2)
]
holds in all three rows.

Evaluating the denominator-cleared principal numerator (Phi_kappa) at these conic points gives
[
oxed{
egin{aligned}
P_1(kappa)
={}&
-6400kappa^4
-632704kappa^3
-18632640kappa^2\
&-185498728kappa
-354262867,
end{aligned}
}
	ag{23}
]
[
oxed{
P_2(kappa)
=
-2(kappa+13)(kappa+19),
}
	ag{24}
]
and
[
oxed{
P_3(kappa)
=
-(4kappa+49)
(192kappa^3+12400kappa^2+252324kappa+1661009).
}
	ag{25}
]

Exact Euclidean division gives
[
oxed{
gcd_{mathbf Q[kappa]}(P_1,P_2,P_3)=1.
}
	ag{26}
]

Thus for every fixed rational/integral (kappa), at least one witness point on one of the conics has
[
Phi_kappa
e0.
]
So the divisibility condition (20) is not an identity in the first-transition parameters for any fixed cubic.

The corresponding first-transition levels are
[
D_1=rac{2kappa+5}{2},
qquad
D_2=kappa+7,
qquad
D_3=rac{2kappa-7}{2}.
	ag{27}
]
Moreover
[
oxed{
gcd_{mathbf Q[kappa]}
(P_1D_1, P_2D_2, P_3D_3)=1.
}
	ag{28}
]
Hence the properness assertion remains true after restricting to the nonzero-transition slice (D
e0).

After adjoining the finitely many standard B09 denominator/zero-phase degeneracy conditions and the reducible-conic condition (17), we obtain one fixed bounded-degree exceptional first-transition carrier
[
oxed{
mathcal X_kappa(j,k,s,t)=0
}
	ag{29}
]
which is a proper algebraic subset for every fixed cubic.

No characteristic-zero exactification of a modular rank-drop congruence is being used here: (29) is the algebraic parameter locus on which the two residue curves may share a component.

---

## 8. Bézout count off the exceptional carrier

Fix a clean first transition (a	o b) with
[
D
e0,
qquad
mathcal X_kappa(j,k,s,t)
e0.
	ag{30}
]

Then:

1. the same-level partner condition is the irreducible conic
   [
   E_{j,k;s,t}(u,v)=0;
   ]
2. the principal B09 condition is
   [
   Phi_kappa(j,k,s,t;u,v)=0;
   ]
3. the two curves have no common irreducible component.

Bézout therefore gives
[
oxed{
#{(u,v)inoverline{mathbf F}_p^2:
E=0, Phi=0}
=
O_P(1).
}
	ag{31}
]

On the root-injective physical core, fixed ((j,u)) determines the actual chord (a'), and fixed ((k,v)) determines (b').  Thus
[
oxed{
j(a')=j(a),quad
j(b')=j(b),quad
mathcal X_kappa(a,b)
e0
Longrightarrow
O_P(1)
	ext{ physical principal partners}.
}
	ag{32}
]

This is stronger than the desired (O(M^{o(1)}n)) one-power bound on this gap-matched subbranch.

---

## 9. What remains after this checkpoint

The new antisymmetric-kernel target was
[
#{	ext{principal second transitions for fixed }a	o b}
stackrel{?}{ll}
M^{o(1)}n.
	ag{33}
]

This note removes two possible sources of a large principal population:

- a completely common ordinary gap;
- vertical preservation of the two first-transition ordinary gaps, away from the bounded-degree carrier (mathcal X_kappa=0).

Therefore any unpayable polynomial family must satisfy
[
oxed{
j(a')
e j(a)
quad	ext{or}quad
j(b')
e j(b)
}
	ag{34}
]
for a polynomial fraction of its mass, unless the first transition lies on (mathcal X_kappa=0).

This is exactly the regime in which the parallel-ladder eight-gap theorem is nontrivial.  For a nonresonant displacement (Delta), the eight physical ordinary gaps have pairwise disjoint prime support outside the fixed mask
[
mathfrak M_Delta.
]

The highest-value successor is therefore:

> retain (Delta) as a genuine state coordinate and combine the gap-moving principal-minor equation with the outside-(mathfrak M_Delta) private-prime valuation pattern.  Show that a polynomial principal family either forces one of the gap-matched algebraic carriers above, or produces too many mutually private divisor coordinates for the available exact score offsets.

This route keeps:

- the literal B09 quotient;
- the moving denominators;
- the exact scalar levels;
- the original physical roots;
- and the original row weights.

No numerator/denominator operator savings are multiplied, and no A02 scalar gauge is counted as a new cancellation axis.

**Main scalar theorem remains OPEN.**
