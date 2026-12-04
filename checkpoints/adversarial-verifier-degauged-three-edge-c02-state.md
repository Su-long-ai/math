# Adversarial verifier — de-gauged three-edge C02 state carries target-scale positive hollow-turn mass

**Status:** proved a prime-free, gauge-free local state for the long private branch.

The rooted C02 turn difference
[
lambda=(J,DeltaSigma,DeltaTau)
]
is a coboundary, so using only turn differences as an orthogonal spectral axis is unsafe.

However C02 also proves that at one fixed exact level
[
D=t
e0
]
the absolute one-edge colour
[
mathcal C(e)
=
(Psi(e),Sigma(e),Tau(e))
]
has **global fibre at most (16)**.

For one actual hollow L with three consecutive represented records
[
e_-, e_0, e_+,
]
retain
[
oxed{
Omega
=
igl(
mathcal C(e_0),
lambda_-,
lambda_+
igr),
}
]
where
[
lambda_-=mathcal C(e_0)-mathcal C(e_-),
qquad
lambda_+=mathcal C(e_+)-mathcal C(e_0)
]
up to the fixed sign convention on (J).

Then (Omega) determines all three absolute colours, has (O_P(1)) physical fibre, and inherits the target-scale positive (L^2) mass already produced by the hole occurrence normalization.

No first-prime projector, character, voltage or global derivative word is used.

---

## 1. Fixed-level absolute C02 colour

On the exact level (D=t), define
[
oxed{
mathcal C(e)
=
(Psi(e),Sigma(e),Tau(e)).
}
	ag{1}
]

C02 checkpoint
`c02-rooted-j-natural-turn-code.md`
proves
[
oxed{
#{e:D(e)=t, mathcal C(e)=c}
le16.
}
	ag{2}
]

This is global over all physical records on the retained positive tail.

It is stronger than a rooted local fibre theorem.

---

## 2. One hollow turn has three consecutive fixed-(t) records

Use the actual long-necklace hollow L
[
e_-=d_{2i-1},
qquad
e_0=d_{2i},
qquad
e_+=d_{2i+1}.
]

All three are literal original four-root records at the same exact scalar
[
D=t.
]

Let
[
C_-=mathcal C(e_-),
qquad
C_0=mathcal C(e_0),
qquad
C_+=mathcal C(e_+).
]

The two consecutive rooted turn codes are
[
lambda_-=(J_-,u_-,z_-),
qquad
lambda_+=(J_+,u_+,z_+).
]

By the definition of the natural colour,
[
oxed{
C_--C_0
}
]
and
[
oxed{
C_+-C_0
}
]
are exactly the two turn-code differences, with the fixed sign on the (Psi)-coordinate.

So knowing
[
(C_0,lambda_-,lambda_+)
]
determines
[
oxed{
C_-,C_0,C_+.
}
	ag{3}
]

---

## 3. De-gauged state has constant physical fibre

Define
[
oxed{
Omega(T)
=
(C_0,lambda_-,lambda_+).
}
	ag{4}
]

Fix one value (Omega).

Equation (3) fixes the three absolute C02 colours.

By (2), each colour has at most (16) physical record realizations.

Therefore the ordered record triple
[
(e_-,e_0,e_+)
]
has at most
[
16^3
]
raw physical realizations.

Requiring the two adjacent record pairs to share the correct literal graph roots, to be clean/root-private, and to form one genuine hollow L only deletes choices.

Hence
[
oxed{
#{T:Omega(T)=Omega}
le
16^3
=
O_P(1).
}
	ag{5}
]

If the central full-original hole coordinate is retained as an auxiliary tag, the fibre only decreases.

---

## 4. Why this removes the coboundary gauge

The difference labels alone satisfy a telescoping identity on every closed record cycle.

The state (Omega) contains an **absolute base colour**
[
C_0.
]

Therefore the transformation
[
(C_-,C_0,C_+)
longleftrightarrow
(C_0,lambda_-,lambda_+)
]
is an invertible affine change of coordinates.

No global gauge freedom remains locally.

This does not manufacture a spectral phase; it simply prevents the physical state from being quotiented by the diagonal colour translation.

---

## 5. Push the normalized positive hollow-turn occurrence vector

Use the previously constructed actual turn-occurrence vector
[
y(T)=m(q(T))^{-1/2}>0
]
with
[
oxed{
|y|_2^2
ge
M^{-o(1)}d^2,
qquad
d=U/n.
}
	ag{6}
]

Define
[
(S_Omega y)(Omega)
=
sum_{T:Omega(T)=Omega}y(T).
	ag{7}
]

By (5),
[
oxed{
|S_Omega|_{2	o2}
le64
}
	ag{8}
]
(up to the fixed role/orientation convention).

Because (y(T)ge0), merging entries in one cell cannot reduce the square norm:
[
oxed{
|S_Omega y|_2^2
ge
|y|_2^2.
}
	ag{9}
]

Put
[
oxed{
z_t^{m abs}:=S_Omega y.
}
	ag{10}
]

Then
[
oxed{
|z_t^{m abs}|_2^2
ge
M^{-o(1)}d^2.
}
	ag{11}
]

Also every cell contains only (O_P(1)) turns and each occurrence amplitude is at most (1), so
[
oxed{
|z_t^{m abs}|_infty
=
O_P(1).
}
	ag{12}
]

Consequently
[
oxed{
|operatorname{supp}z_t^{m abs}|
ge
M^{-o(1)}d^2.
}
	ag{13}
]

Thus the target-scale positive mass and target-scale support breadth survive in a gauge-free absolute C02 state.

---

## 6. Physical principal-free typing remains available

The absolute C02 state itself does not display the missing corner.

If desired refine to
[
oxed{
widehatOmega
=
(c_{m hole};C_0,lambda_-,lambda_+).
}
	ag{14}
]

Because
[
c_{m hole}
otin V,
]
the scalar principal vector vanishes on every retained cell.

Adding (c_{m hole}) cannot increase the fibre in (5).

Hence all conclusions (8)--(13) remain valid for (widehatOmega).

This gives a state which is simultaneously:

- target-scale positive;
- principal-free in the original scalar coordinate;
- absolute rather than coboundary-gauged;
- constant-fibre in physical records;
- entirely characteristic-zero.

---

## 7. Relation to C02 rank / jet machinery

For each of the two adjacent turns, the state already contains the full natural difference
[
(J,DeltaSigma,DeltaTau)
]
and the shared absolute middle edge colour.

Therefore any C02 theorem stated in terms of:

- fixed exact level (D);
- one absolute edge natural coordinate;
- one or both turn differences;
- rooted shared physical endpoints;

can be applied directly to this same positive state.

No reconstruction through a global word is required.

---

## 8. What remains

The current long branch has now paid:

- scalar principal direction;
- whole-word copy;
- pair-state root lift;
- local hollow-turn occurrence normalization;
- coboundary gauge;
- physical record multiplicity.

The remaining theorem is an **operator/inverse bound on the broad absolute three-edge C02 state**
[
widehatOmega.
]

A successful next step may use a genuine non-coboundary voltage or B09 phase, but it must be attached to the same three records before final scalar synthesis.

No further gain may be claimed merely from the two turn differences themselves.
