# Primitive three-record secant determinant: common packets and recurrent projector primes meet on one integer

**Status: PROVED exact three-record arithmetic interface. Scalar eighth remains OPEN.**

This note supplies the primitive multi-record determinant requested by the
current incidence/verifier frontier.

Take three genuine true rows \(E,F,G\) on the same exact nonzero level.
Write
\[
(d_E,Q_E),\qquad(d_F,Q_F),\qquad(d_G,Q_G),
\qquad
\rho_X=Q_X/d_X,
\]
with all three ordinary defects nonzero.

For two rows put
\[
s(E,F)
=
\frac{\rho_E-\rho_F}{d_E-d_F}
=
\frac{
Q_Ed_F-Q_Fd_E
}{
d_Ed_F(d_E-d_F)
}.
\]

The new integer is
\[
\boxed{
\begin{aligned}
J(E;F,G)
={}&
Q_Ed_Fd_G(d_F-d_G)\\
&+
Q_Fd_Ed_G(d_G-d_E)\\
&+
Q_Gd_Ed_F(d_E-d_F).
\end{aligned}
}
\tag{1}
\]

It is a genuine three-record invariant of polynomial height
\[
|J|\ll M^5
\tag{2}
\]
under the usual root-height convention.

---

## 1. \(J\) is the primitive numerator of a secant difference

Let
\[
D_{EF}=Q_Ed_F-Q_Fd_E,
\qquad
C_{EF}=d_Ed_F(d_E-d_F),
\]
and similarly for \(EG\).

Direct expansion gives
\[
\boxed{
D_{EF}C_{EG}-D_{EG}C_{EF}
=
d_E\,J(E;F,G).
}
\tag{3}
\]

Therefore
\[
\boxed{
s(E,F)-s(E,G)
=
\frac{
J(E;F,G)
}{
d_Ed_Fd_G(d_E-d_F)(d_E-d_G)
}.
}
\tag{4}
\]

The factor \(d_E\) in the raw cross-multiplied numerator is forced by the
shared source and has been divided out in \(J\).  Thus \(J\) is precisely
the primitive three-record integer one should test for new divisor
information.

---

## 2. Characteristic-zero geometry

The determinant of the three true moment points is
\[
\mathcal A(E,F,G)
=
\det
\begin{pmatrix}
1&d_E&\rho_E\\
1&d_F&\rho_F\\
1&d_G&\rho_G
\end{pmatrix}.
\]

Clearing the three row denominators,
\[
\boxed{
J(E;F,G)
=
-d_Ed_Fd_G\,\mathcal A(E,F,G).
}
\tag{5}
\]

Hence
\[
\boxed{
J=0
\iff
(d_E,\rho_E),(d_F,\rho_F),(d_G,\rho_G)
\text{ are collinear}.
}
\tag{6}
\]

Outside vertical coincidences this is equivalently
\[
s(E,F)=s(E,G).
\]

So the zero set is exactly a rooted exact-secant collision.  The existing
fixed-line receiver and the new rooted secant-squareclass theorem already
pay this characteristic-zero branch.

---

## 3. Exact valuation law for a source-attached private packet

Work on the two-sided hard graph from
\`notes/main-two-sided-vertex-private-packets.md\`.
For every retained outgoing edge from \(E\), the source has one fixed packet
\[
O_E
=
\prod_{\substack{p^a\Vert|d_E|\\p\nmid2t\,d_F}}p^a.
\]

For a wedge \(E;F,G\) retained in the same outgoing packet class, every
prime power
\[
p^a\Vert O_E
\]
satisfies
\[
p\nmid2t\,d_Fd_G.
\]
The Newton identity
\[
\gcd(d_E,Q_E)\mid2t
\]
therefore gives
\[
p\nmid Q_E.
\]

Reduce (1) modulo \(p^a\).  Every term except the first contains \(d_E\),
so
\[
\boxed{
J(E;F,G)
\equiv
Q_Ed_Fd_G(d_F-d_G)
\pmod{p^a}.
}
\tag{7}
\]

The coefficient \(Q_Ed_Fd_G\) is a \(p\)-adic unit.  Consequently
\[
\boxed{
\min\!\bigl(a,v_p(J)\bigr)
=
\min\!\bigl(a,v_p(d_F-d_G)\bigr).
}
\tag{8}
\]

In particular
\[
\boxed{
O_E\mid J(E;F,G)
\iff
d_F\equiv d_G\pmod{O_E}.
}
\tag{9}
\]

This is the required primitive behavior: the packet divisor of \(d_E\)
has not survived as a trivial row factor in \(J\).  It measures an
independent companion difference.

---

## 4. A recurrent genuine secant-projector prime also divides the same \(J\)

Fix one global projector label \(\lambda\).
Suppose the **same actual prime** \(q\) is a legal secant mark on both
edges \(E\!-\!F\) and \(E\!-\!G\):
\[
q\mid D_{EF}+\lambda C_{EF},
\qquad
q\mid D_{EG}+\lambda C_{EG},
\tag{10}
\]
with the usual unit conditions
\[
q\nmid
d_Ed_Fd_G(d_E-d_F)(d_E-d_G).
\tag{11}
\]

Then modulo \(q\),
\[
s(E,F)\equiv-\lambda,
\qquad
s(E,G)\equiv-\lambda.
\]
Hence their difference vanishes modulo \(q\).
The denominator in (4) is a \(q\)-unit, so
\[
\boxed{
q\mid J(E;F,G).
}
\tag{12}
\]

Thus a repeated physical projector name is no longer merely an
edge-by-edge decoding label: on a rooted wedge it becomes a divisor of one
common characteristic-zero integer.

---

## 5. Packet and projector divisors are independent on \(J\)

Every true projector prime is a unit on the ordinary secant denominator
factor
\[
d_Ed_F(d_E-d_F)
\]
of its marked edge.  In particular, on the wedge above,
\[
q\nmid O_E.
\]

Therefore, whenever (9) and (10) hold simultaneously,
\[
\boxed{
O_Eq\mid J(E;F,G).
}
\tag{13}
\]

If \(k\) different projector slots carry pairwise distinct recurrent actual
primes \(q_1,\ldots,q_k\), then
\[
\boxed{
O_E\prod_{j=1}^kq_j
\mid
J(E;F,G).
}
\tag{14}
\]

Once the product on the left exceeds \(2|J|\), (14) forces
\[
J=0,
\]
hence an exact rooted secant collision, already payable by the
characteristic-zero receiver.

This is the first exact place in the current residual where the
denominator-side packet and numerator-side projector names multiply on the
**same primitive integer**.

---

## 6. What positive density does and does not supply

For one fixed source \(E\), partition its retained companions by
\[
d_F\bmod O_E.
\]
Ordinary Cauchy produces many wedges satisfying (9) whenever the outgoing
degree substantially exceeds the packet modulus.

That step is legal because \(O_E\) has already been frozen vertexwise before
the wedge is formed.

However, density alone does **not** force the two wedge edges to reuse one
projector prime \(q\).  The projector names may still form a high-distance
code across companions.  Thus (13) is a valid multiplicative interface,
not yet a complete lower-bound supplier.

Conversely, a recurrent projector prime without (9) still gives (12), but
one root-scale prime is far below the height \(M^5\) of \(J\).

The live task is now sharply combinatorial/physical:

> force enough wedges on the same original mass to carry both
> a source-packet residue collision and one or more recurrent genuine
> projector names, or find another native mark which divides the same
> primitive \(J\).

---

## 7. Relation to the rooted squareclass wedge theorem

If the divisor product in (14) exactifies \(J=0\), then
\[
s(E,F)=s(E,G),
\]
so certainly
\[
\Xi(s(E,F))=\Xi(s(E,G)).
\]

The incidence branch's rooted squareclass contraction then pays the wedge
with only \(M^{o(1)}\) codegree and permits arbitrary Hilbert-valued outer
continuation.

Thus the new determinant gives a concrete bridge
\[
\boxed{
\text{reused physical moduli}
\to
J(E;F,G)
\to
\text{exact secant collision}
\to
\text{rooted squareclass payment}.
}
\tag{15}
\]

This bridge preserves the projection order: the three physical rows and
their real marks are kept until after \(J\) is formed.

---

## 8. Canonical successor

Do not search for another two-row decoder.

The next useful theorem is one of:

1. **same-source recurrent-prime lower:** on a fixed-power fraction of the
   packet-residue wedges (9), a genuine projector prime recurs on both
   edges;
2. **multi-native divisor of \(J\):** show that the separated transverse
   mark / B04 full-frequency determinant supplies an additional divisor of
   the same \(J\);
3. **higher wedge determinant:** use two or more companion rows so that
   distinct edge-dependent projector primes enter one common eliminant
   without requiring literal name recurrence.

The acceptance test is now exact: after all forced \(d_E,d_F,d_G\) factors
are removed, the new modulus must divide the primitive integer (1).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
