# Two-sided vertex-attached private packets on the hard secant graph

**Status: PROVED two-sided selector compression. Scalar eighth remains OPEN.**

This note strengthens
\`notes/main-common-private-packet-secant-star.md\`.
The bidirectional hard-fresh branch does not merely contain one large
record-dependent divisor packet on each oriented edge.  After only
\(M^{o(1)}\) weighted loss, both directional packets can be made
**vertex-attached** simultaneously.

This removes the remaining per-edge selector entropy from the denominator
side.

---

## 1. Directional full packets

At one exact nonzero level \(t\), for an oriented physical edge
\[
E\to F
\]
define
\[
I(E,F)
=
\prod_{\substack{p^a\Vert |d_F|\\p\nmid2t\,d_E}}p^a
\tag{1}
\]
and the reverse packet
\[
O(E,F)
=
\prod_{\substack{p^a\Vert |d_E|\\p\nmid2t\,d_F}}p^a.
\tag{2}
\]

The letters \(I,O\) stand for the packet attached to the incoming target
and the outgoing source, respectively.

On the bidirectional hard-fresh branch, the squarefree radicals in both
directions exceed \(R\).  Hence
\[
\boxed{
I(E,F)>R,\qquad O(E,F)>R.
}
\tag{3}
\]

Their prime supports are disjoint:
\[
\boxed{\gcd(I(E,F),O(E,F))=1.}
\tag{4}
\]
Indeed a prime in \(I\) divides \(d_F\) and not \(d_E\), while a prime in
\(O\) divides \(d_E\) and not \(d_F\).

---

## 2. First compression: freeze the incoming packet at every target

Fix a target row \(F\).  As the incoming anchor \(E\) varies, every
\(I(E,F)\) is obtained by choosing whole prime-power blocks from the fixed
integer \(d_F\).

Therefore
\[
\#\{I(E,F):E\}
\le2^{\omega(d_F)}
\le\tau(|d_F|)
=
M^{o(1)}.
\tag{5}
\]

For any nonnegative original edge weights, partition the incoming edges at
\(F\) by \(I(E,F)\) and retain a class of maximal total weight.

Doing this independently at every target retains
\[
M^{-o(1)}
\]
of the total edge weight and produces one fixed packet
\[
I_F
\]
for every target with retained incoming mass:
\[
\boxed{
I(E,F)=I_F
\quad
\text{on all retained }E\to F.
}
\tag{6}
\]

---

## 3. Second compression: freeze the reverse packet at every source

Now work inside the already-retained subgraph.

Fix a source row \(E\).  As \(F\) varies,
\[
O(E,F)
\]
is obtained by choosing whole prime-power blocks from the fixed integer
\(d_E\).  Hence again
\[
\#\{O(E,F):F\}
\le\tau(|d_E|)
=
M^{o(1)}.
\tag{7}
\]

Partition the retained outgoing edges at \(E\) by \(O(E,F)\) and keep a
maximal-weight class.

This second refinement costs another \(M^{o(1)}\), so the final graph
\[
\mathcal G_{\rm reg}
\]
satisfies
\[
\boxed{
w(\mathcal G_{\rm reg})
\ge M^{-o(1)}w(\mathcal G_{\rm hard}).
}
\tag{8}
\]

Every surviving vertex now has two fixed packet states whenever the
corresponding incidence is nonempty:

- an incoming packet \(I_V\);
- an outgoing packet \(O_V\).

For every retained oriented edge
\[
E\to F,
\]
\[
\boxed{
I(E,F)=I_F,\qquad
O(E,F)=O_E.
}
\tag{9}
\]

The first property survives the second refinement because edges are only
deleted.

---

## 4. Every hard edge now has a product modulus \(>R^2\)

From (3), (4), and (9),
\[
I_F>R,\qquad O_E>R,\qquad \gcd(I_F,O_E)=1.
\]
Thus the edge modulus
\[
\boxed{
C_{E,F}:=O_EI_F
}
\tag{10}
\]
satisfies
\[
\boxed{
C_{E,F}>R^2.
}
\tag{11}
\]

Both factors divide the reduced denominator of the same exact symmetric
secant
\[
s(E,F)=s(F,E),
\]
with their full prime-power exponents.  Hence
\[
\boxed{
C_{E,F}\mid\operatorname{den}s(E,F).
}
\tag{12}
\]

Unlike the original projective prime-name vector, the two factors in
\(C_{E,F}\) are no longer adaptive edge labels: they are read directly
from the two endpoint states
\[
(O_E,I_F).
\]

---

## 5. Two endpoint congruences for the same exact secant

Write
\[
d_F=I_Fm_F,
\qquad
d_E=O_Em_E.
\]
The packet definitions give
\[
\gcd(I_F,2t\,d_E\,m_F)=1,
\qquad
\gcd(O_E,2t\,d_F\,m_E)=1.
\tag{13}
\]

The one-sided composite secant formula applied at the target gives
\[
\boxed{
I_Fs(E,F)
\equiv
-\frac{Q_F}{m_Fd_E}
\pmod{I_F}.
}
\tag{14}
\]

Because the secant is symmetric, apply the same theorem with the roles
swapped:
\[
\boxed{
O_Es(E,F)
\equiv
-\frac{Q_E}{m_Ed_F}
\pmod{O_E}.
}
\tag{15}
\]

Multiplying (14) by the unit \(O_E\) and (15) by the unit \(I_F\) gives
the residue of the **single** normalized rational
\[
C_{E,F}s(E,F)
\]
modulo the two coprime factors:
\[
\boxed{
C_{E,F}s(E,F)
\equiv
-\frac{O_EQ_F}{m_Fd_E}
\pmod{I_F},
}
\tag{16}
\]
\[
\boxed{
C_{E,F}s(E,F)
\equiv
-\frac{I_FQ_E}{m_Ed_F}
\pmod{O_E}.
}
\tag{17}
\]

CRT therefore determines
\[
\boxed{
C_{E,F}s(E,F)\pmod{C_{E,F}}
}
\tag{18}
\]
from the two endpoint packet states and the literal endpoint moments.

This is a genuine product-modulus statement with
\[
C_{E,F}>R^2.
\]

---

## 6. Both endpoint moment carriers are simultaneously present

The target packet gives
\[
\boxed{
3S_FQ_F\equiv2t\pmod{I_F},
\qquad
4K_F\equiv Q_F^2\pmod{I_F}.
}
\tag{19}
\]

The source packet gives
\[
\boxed{
3S_EQ_E\equiv2t\pmod{O_E},
\qquad
4K_E\equiv Q_E^2\pmod{O_E}.
}
\tag{20}
\]

Thus every retained edge is simultaneously constrained by two
endpoint-attached moment carriers at coprime moduli, and those same two
moduli normalize the exact pair secant.

No switched record, anonymous residue class, or auxiliary prime is used.

---

## 7. Why this is stronger than the bidirectional radical lower alone

The earlier bidirectional theorem says that each hard pair possesses two
large disjoint fresh divisor packets.

That still has the logical form
\[
\forall(E,F)\ \exists(I_{E,F},O_{E,F}).
\]

The present two-stage weighted refinement upgrades it to
\[
\boxed{
\forall(E,F)\in\mathcal G_{\rm reg}:
\quad
I_{E,F}=I_F,\quad
O_{E,F}=O_E,
}
\tag{21}
\]
while retaining the whole hard mass up to \(M^{o(1)}\).

This is exactly the common-carrier property needed before a multi-record
incidence or operator theorem can multiply the two divisor directions.

---

## 8. Critical scale

On a hard roster of size \(U\), take as before
\[
R=\frac{U}{n^{1+\eta}}.
\]
Then every retained edge has
\[
\boxed{
C_{E,F}
>
\frac{U^2}{n^{2+2\eta}}.
}
\tag{22}
\]

At
\[
U\asymp n^2,
\]
this becomes
\[
\boxed{
C_{E,F}>n^{2-2\eta-o(1)}.
}
\tag{23}
\]

Thus the product of the two **vertex-attached** private packets already
lives at essentially the historical first-prime scale \(n^2\).

This does not yet prove the final scalar bound: a large denominator divisor
is not automatically an independent projector.  It does show that the
remaining missing old-\(p\) scale is now physically present in one
two-sided endpoint code rather than dispersed among adaptive prime names.

---

## 9. Canonical successor

The highest-value next theorem is now a two-sided composite-modulus
operator/incidence estimate on \(\mathcal G_{\rm reg}\).

The legal input is exactly:

\[
\boxed{
\begin{array}{c}
E\to F,\quad O_E>R,\ I_F>R,\ \gcd(O_E,I_F)=1,\\
O_EI_F\mid\operatorname{den}s(E,F),\\
O_EI_F\,s(E,F)\pmod{O_EI_F}
\text{ is given by (16)--(18)},\\
\text{and (19)--(20) hold on the literal endpoints.}
\end{array}
}
\]

A successful theorem may now seek:

1. a product-character saving of order \((O_EI_F)^{-1+o(1)}\);
2. a two-sided incidence bound with endpoint-attached moduli;
3. or an inverse theorem showing near-saturation forces one fixed exact
   characteristic-zero carrier.

The two directional packet selectors themselves no longer cost a power.
