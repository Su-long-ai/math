# A07 — complete three-matching unimodular skeleton and symmetric gap fibres

**Status: PROVED pointwise unit-level / outer-inner structural theorem.**
The generic nonzero fixed-level target remains open.

Work in the integral depressed coordinate
[
f(x)=x^3+kappa x
]
on the canonical one-sign tail.  For the unit sector sort the four physical
roots
[
a<b<c<d
]
and orient
[
epsilon=f(a)+f(d)-f(b)-f(c)in{pm1}.
]

Put
[
p=b-a,qquad q=c-b,qquad r=d-c,qquad h=r-p.
]
The existing A07 unit theorem gives (r<p), hence (h<0).

For any ordered pair (u<v), define
[
D(u,v)=v-u,qquad
Q^-(u,v)=u^2+uv+v^2+kappa,
]
so that
[
f(v)-f(u)=D(u,v)Q^-(u,v).
]
For a same-sign pair define
[
S(u,v)=u+v,qquad
Q^+(u,v)=u^2-uv+v^2+kappa,
]
so that
[
f(u)+f(v)=S(u,v)Q^+(u,v).
]

## 1. All three perfect matchings are unimodular

The three perfect matchings of the four roots give three exact determinant
one identities.

### Same-sign matching ((ad)|(bc))

[
S(a,d)Q^+(a,d)-S(b,c)Q^+(b,c)=epsilon.
	ag{1}
]

### Exterior adjacent matching ((cd)|(ab))

[
D(c,d)Q^-(c,d)-D(a,b)Q^-(a,b)=epsilon.
	ag{2}
]

### Long-cross matching ((bd)|(ac))

[
oxed{
D(b,d)Q^-(b,d)-D(a,c)Q^-(a,c)=epsilon.
}
	ag{3}
]

Since
[
D(a,c)=p+q=:u,qquad
D(b,d)=q+r=u+h,
]
the third identity is
[
(u+h)Q^-(b,d)-uQ^-(a,c)=epsilon.
	ag{4}
]

Thus the unit record carries a unimodular factorization on **every perfect
matching of (K_4)**, covering all six unordered physical pairs.

For each matching
[
L_eQ_e-L_{e'}Q_{e'}=epsilon,
]
every cross gcd between one factor on (e) and one factor on (e') is one.
In particular the two pair conductors below are coprime.

## 2. Six derivative-conductor lanes

For each of the six unordered edges (e={x,y}), let (L_e) be its
linear factor:
- (x+y) for the two same-sign edges (ad,bc);
- (|x-y|) for the four opposite-sign edges (ab,ac,bd,cd).

Let (Q_e) be the corresponding quadratic cofactor and define
[
C_e=(L_e,Q_e).
	ag{5}
]

For either the sum or difference factorization,
[
Q_e-f'(x)
]
is divisible by (L_e).  Hence
[
oxed{
C_e=(L_e,f'(x))=(L_e,f'(y)).
}
	ag{6}
]

If (e,e') are disjoint complementary edges, one of (1)--(3) gives
[
oxed{(C_e,C_{e'})=1.}
	ag{7}
]

Therefore, for a prime (ell), the edge set
[
mathcal E_ell={e:ellmid C_e}
]
is an intersecting family of edges of (K_4): it contains no disjoint pair.

If (mathcal E_ell) consists of at least two edges with a common vertex
(x), then
[
ellmid f'(x).
	ag{8}
]
Thus every non-triangular shared conductor prime has a unique physical
endpoint provenance.

The only intersecting family with at least three edges and no common vertex
is a triangle.  For an odd prime (ell), a conductor triangle forces the
three corresponding roots to be (0modell), hence
[
oxed{ellmidkappa.}
	ag{9}
]
Indeed, in every triangle the two difference-edge congruences identify the
three roots modulo (ell), while the same-sign edge makes twice that common
residue zero; then (6) gives (kappaequiv0modell).

Consequences:

- if (kappa
e0), every triangle conductor prime is supported on the fixed
  finite set of primes dividing (2kappa);
- for the pure cube (kappa=0), conductor triangles are a genuine special
  branch and must be retained rather than silently assigned to one endpoint.

This gives the exact six-lane refinement of the earlier four-lane provenance
theorem.

## 3. Six reciprocal square-modulus congruences

Because
[
C_e^2mid L_eQ_e,
]
the complementary unimodular identity gives, for every edge (e) and its
matching complement (e'),
[
oxed{
L_{e'}Q_{e'}equivpm1pmod{C_e^2},
}
	ag{10}
]
with the sign determined by the orientation in (1)--(3).

Thus all six physical pair conductors supply reciprocal congruences.  Away
from the pure-cube triangle branch, prime-primary overlap between these
moduli is organized only by a unique physical endpoint.

## 4. Uniform conductor tails for all six edges

For every one of the six lanes and every (Cge1),
[
oxed{
#{rinmathcal E_epsilon:C_e(r)ge C}
ll_{P,eta}
M^eta nleft(1+rac{M}{C}ight).
}
	ag{11}
]

Proof: expose one endpoint (xin A).  By (6), every possible conductor
(d) divides the polynomial-height integer (f'(x)), so there are only
(M^{o(1)}) choices.  The other endpoint is constrained to one residue class
[
yequiv xpmod d
]
for a difference edge, or
[
yequiv-xpmod d
]
for a sum edge, leaving (O(1+M/d)) physical integers.  Once one edge pair is
fixed, its complementary pair in (1), (2), or (3) has one prescribed
nonzero binary cubic sum/difference and hence only (M^{o(1)}) actual
completions.

Therefore the excess-scale annulus can impose **all six**
[
C_e<U=M/H
]
simultaneously at the same (o(m)) cost on a bad unit level.

## 5. Symmetric long-cross gap fibre

The earlier adjacent-gap theorem fixed ((	au,h,p)).  There is a completely
symmetric theorem for the long cross gap
[
u=p+q=c-a.
]

Recall
[
X=p+r=2p+h,qquad
Y=(p+q)+(q+r)=2u+h,
]
and the ordinary square defect
[
mathfrak q=a^2-b^2-c^2+d^2.
]

The fixed-level resultant identity gives
[
3(X^2-h^2)(Y^2-h^2)
=
4h^4+16kappa h^2+12mathfrak q^2-16	au h.
]
Rearranging in the other direction yields
[
oxed{
3(Y^2-h^2)X^2-12mathfrak q^2
=
h(3hY^2+h^3+16kappa h-16	au).
}
	ag{12}
]

Since
[
Y^2-h^2=4u(u+h)>0,
]
for fixed ((	au,h,u)) the left side is a binary quadratic norm in
((X,mathfrak q)).

If
[
h(3hY^2+h^3+16kappa h-16	au)
e0,
]
the standard binary norm bound gives
[
oxed{
m^{m nr}_{	au,h,u}ll M^eta.
}
	ag{13}
]

Once (X) is known,
[
p=(X-h)/2,qquad q=u-p,qquad r=p+h
]
are fixed, and for (h
e0) the square-defect identity fixes the base root.

The resonance is target-sized.  If (h=0), the existing equal-exterior-gap
factorization is divisor-sized.  Otherwise resonance implies
[
h(3Y^2+h^2+16kappa)=16	au,
]
so (hmid16	au), and then (Y^2), hence (u), has only
(M^{o(1)}) possibilities.  For one resonant ((h,u)), expose (ain A);
the scalar equation is quadratic in (p), so there are only (O(1))
completions.  Therefore
[
oxed{
m^{m res}_{	au,	ext{outer-inner},u}
ll M^eta n.
}
	ag{14}
]

After target-sized deletion, every fixed
[
(h,u),qquad u=c-a=p+q,
]
has subpower multiplicity.

## 6. Unit-level consequence

On (	au=pm1), every surviving record is outer-inner.  After deleting
target-sized resonances, the record family is simultaneously near-injective
in the two exact gap codes
[
(h,p),qquad (h,u=p+q),
]
while the two complementary exterior/cross gap pairs satisfy
[
(r,p)=1,qquad (u+h,u)=1.
]

Thus a hypothetical bad unit level must realize (M^{-o(1)}m) distinct
outer-gap pairs and (M^{-o(1)}m) distinct long-cross-gap pairs, and carry
the full six-lane conductor/reciprocal CRT skeleton above.

This is a stronger all-integer normal form than the previous four-lane
double-unimodular checkpoint.  It still does not close the unit-level count.

## 7. Next

The next useful split is now explicit:

1. **non-pure depressed cubic (kappa
e0):** ignore the fixed finite
   triangle-prime support and exploit the star/private six-lane CRT
   decomposition;
2. **pure cube (kappa=0):** isolate genuine conductor triangles as a
   separate branch; they correspond to three physical roots collapsing to
   the critical residue (0) modulo the shared prime;
3. in both cases combine the two near-injective gap coordinates
   ((h,p)), ((h,u)) with the signed A03 ((U,V)) annulus rather than
   proving another one-coordinate fibre theorem.
