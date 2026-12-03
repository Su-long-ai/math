# C01 checkpoint — a rooted nonzero native hyperbola has minimal additive energy and cannot be a large low-doubling three-code carrier

**Status: PROVED exact additive-energy theorem for rooted native cells + interface with the C08 Young/BSG branch. Scalar eighth remains OPEN because the rooted-heavy-cell inverse and the global BSG inverse are alternative localizations unless their overlap is separately forced.**

Fix one physical center three-code
[
z_*=(C_*,A_*,B_*),
]
and one nonzero rooted native label
[
(	au,c),qquad c
e0.
]

The rooted-cell normal form gives target three-codes
[
z(a)
=
(C_*+	au, A_*+a, B_*+c/a),
qquad ain Esubsetmathbf F_p^	imes.
]

After subtracting the fixed translate and fixed first coordinate, the additive geometry is exactly the hyperbola
[
H_c(E)
=
{(a,c/a):ain E}
subsetmathbf F_p^2.
]

This checkpoint proves
[
oxed{
E_+(H_c(E))
le
2m^2+m_0^2
le
3m^2,
}
]
where
[
m=|E|,
qquad
m_0=|{ain E:-ain E}|
le m.
]

Consequently
[
oxed{
|H_c(E)+H_c(E)|
ge
rac{m^4}{E_+(H_c(E))}
ge
rac{m^2}{3}.
}
]

Thus every (m)-petal rooted native cell has essentially **maximal additive growth**.  No subset of size (m'	oinfty) on one nonzero rooted hyperbola can have doubling (m'^{o(1)}).

This sharply separates two current inverse mechanisms:

- a heavy fixed native cell gives a rooted hyperbola fan;
- near-saturation of the first non-isometric Young step gives a large low-doubling genuine three-code set.

Those two structures cannot coincide on a large subset of one fixed nonzero rooted cell.

---

## 1. Translation reduction

All targets in the rooted cell have the same first coordinate
[
C=C_*+	au.
]

Subtract the constant vector
[
(C_*+	au,A_*,B_*).
]

The target set becomes
[
widetilde H_c(E)
=
{(0,a,c/a):ain E}.
]

The first coordinate is irrelevant to additive energy, so it suffices to study
[
H_c(E)
=
{(a,c/a):ain E}.
	ag{1}
]

---

## 2. Representation multiplicity of one pair sum

For
[
(s,t)inmathbf F_p^2,
]
let
[
r(s,t)
=
#left{
(a,b)in E^2:
a+b=s,quad
rac ca+rac cb=t
ight}.
	ag{2}
]

Since
[
rac ca+rac cb
=
crac{a+b}{ab},
]
every representation satisfies
[
t
=
crac{s}{ab}.
	ag{3}
]

### Case 1: (s
e0)

Then (t
e0), because (a,b,c
e0). Equation (3) gives
[
ab=rac{cs}{t}.
	ag{4}
]

Thus (a,b) are the roots of
[
X^2-sX+rac{cs}{t}=0.
	ag{5}
]

There are at most two ordered roots:
[
oxed{
r(s,t)le2
qquad(s
e0).
}
	ag{6}
]

### Case 2: (s=0)

Then (b=-a), and automatically
[
t=rac ca+rac c{-a}=0.
]

Hence the only sum with first coordinate zero is
[
(s,t)=(0,0),
]
with
[
oxed{
r(0,0)
=
m_0
:=
#{ain E:-ain E}.
}
	ag{7}
]

For (s=0,t
e0), there are no representations.

So ((0,0)) is the unique potentially high-multiplicity sum.

---

## 3. Exact energy bound

The additive energy is
[
E_+(H_c(E))
=
sum_{s,t}r(s,t)^2.
	ag{8}
]

The total number of ordered pairs is
[
sum_{s,t}r(s,t)=m^2.
	ag{9}
]

Separate the exceptional zero sum:
[
E_+
=
m_0^2
+
sum_{s
e0,t}r(s,t)^2.
]

For (s
e0), (rle2), hence
[
r^2le2r.
]

Therefore
[
egin{aligned}
E_+
&le
m_0^2
+
2sum_{s
e0,t}r(s,t)\
&=
m_0^2
+
2(m^2-m_0).
end{aligned}
	ag{10}
]

In particular
[
oxed{
E_+(H_c(E))
le
2m^2+m_0^2
le
3m^2.
}
	ag{11}
]

The only way to approach the upper constant is to have many antipodal pairs (a,-a).

---

## 4. Sumset lower bound

By Cauchy--Schwarz,
[
m^4
=
left(sum_{s,t}r(s,t)ight)^2
le
|H_c(E)+H_c(E)|
E_+(H_c(E)).
]

Using (11),
[
oxed{
|H_c(E)+H_c(E)|
ge
rac{m^2}{3}.
}
	ag{12}
]

Hence the additive doubling constant satisfies
[
oxed{
rac{|H_c(E)+H_c(E)|}{|H_c(E)|}
ge
rac m3.
}
	ag{13}
]

So every polynomial-size rooted fan has polynomially large doubling.

---

## 5. Every large subset has the same property

Let
[
E'subseteq E,
qquad
m'=|E'|.
]

The proof above uses only
[
c
e0
]
and nonzero parameters. Therefore
[
oxed{
E_+(H_c(E'))le3(m')^2,
}
	ag{14}
]
and
[
oxed{
|H_c(E')+H_c(E')|
ge
(m')^2/3.
}
	ag{15}
]

Thus one cannot repair the contradiction by passing to a large subset of the rooted fan.

In particular, if
[
m'ge n^eta
]
for fixed (eta>0), then its doubling constant is at least
[
n^{eta-o(1)}.
]

---

## 6. Antipodal lane

The unique exceptional high-representation sum is
[
z(a)+z(-a).
]

In translated ((A,B))-coordinates,
[
(a,c/a)+(-a,-c/a)=(0,0).
]

So antipodal petals are exact opposite points on the rooted hyperbola.

They may contribute
[
m_0^2
]
to additive energy, but even the maximally antipodal case still satisfies
[
E_+le3m^2
]
and therefore does not create low doubling.

This lane should be kept distinct from the quadratic-character exception:

- antipodality is an additive relation in the petal parameter;
- quadratic (chi) makes the **character kernel** rank one on all distinct petals.

They are different phenomena.

---

## 7. Interface with the C08 Young/BSG inverse

C08 proves that near-saturation of
[
fmapsto f*widetilde f
]
forces a large genuine three-code subset
[
S'
]
with small additive doubling.

Suppose a positive proportion of (S') lay inside one fixed nonzero rooted native cell. Then for some
[
E'subsetmathbf F_p^	imes
]
with (|E'|) polynomially large, the corresponding code subset would be
[
H_c(E')
]
up to translation.

But (15) gives
[
|H_c(E')+H_c(E')|
ge
|E'|^2/3,
]
contradicting any subpower doubling bound once (|E'|) is polynomial.

Therefore:

[
oxed{
	ext{a large low-doubling BSG carrier cannot concentrate inside one nonzero rooted native cell.}
}
	ag{16}
]

Equivalently, if both inverse mechanisms are simultaneously present, the BSG carrier must spread over polynomially many distinct rooted labels/centers.

That spread is a new structural obligation, not a free direct sum.

---

## 8. What this does and does not close

This result rules out the most direct attempt to identify the heavy rooted native fan with the low-doubling critical Young extremizer.

It does **not** yet show that a global counterexample must satisfy both inverses on the same mass:

- the heavy-cell inverse comes from the centered native variance by a max-cell argument;
- the BSG inverse comes from near-saturation of the first non-isometric convolution step.

A complete synthesis must prove that one branch of a hypothetical scalar failure carries enough mass through both localizations, or else use their incompatibility as a dichotomy.

The useful dichotomy is now explicit:

1. **rooted-cell concentration** — additive energy is minimal; use the hyperbola/character geometry;
2. **Young near-saturation / low doubling** — mass must spread across many native cells; exploit cross-cell row/score/carry structure.

No global STATUS.md or HANDOFF.md edit is made.
