# C04 checkpoint 47 — literal graph voltage has an exact signed two-port tensor placement

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED native placement / orientation ledger for the literal graph voltage in the actual signed two-port record input. Scalar eighth remains OPEN on the edge-concentrated norm inside this correctly typed block.

The current owner routing asks C04 to place an **already-present physical graph voltage** in the actual signed two-port input on the concentrated branch, including both directions of every crossed edge.

This checkpoint gives that placement exactly.

It also records the necessary scope correction:
\[
\boxed{\text{a heavy CP44 chord-recut-voltage fibre may NOT be re-used as a literal graph-voltage fibre.}}
\]

The literal graph voltage must be partitioned/selected again from the same original positive two-port word mass, as in the verified replacement theorem f5ffde11.

Once that is done, the signed record operator has the native tensor frequencies
\[
\boxed{
(+\xi,\chi)\ \text{on the positive crossed leg},\qquad
(-\xi,\chi)\ \text{on the reoriented negative crossed leg}.
}
\tag{1}
\]
The additive frequency changes sign under reversal. The physical multiplicative character does **not** invert; reversal changes its quotient phase only by a row-diagonal gauge.

No new character, no second voltage projector, and no changed row weight are introduced.

## 1. Literal graph voltage and reversal

For physical source/target chords
\[
c=(x,y),\qquad d=(a,v),
\]
put
\[
j=x-y,\quad q=a-v,\quad
G=P(x)-P(y),\quad D=P(a)-P(v).
\]
The literal C02/B04 graph voltage is
\[
\boxed{
W_{\rm gr}(c,d)
=
\frac{(a-x)(G-D)}{j-q}.
}
\tag{2}
\]

Reverse the same crossed edge:
\[
W_{\rm gr}(d,c)
=
\frac{(x-a)(D-G)}{q-j}
=
-W_{\rm gr}(c,d).
\]
Hence
\[
\boxed{
W_{\rm gr}(d,c)=-W_{\rm gr}(c,d).
}
\tag{3}
\]

## 2. Quotient phase under reversal

Let
\[
g=G\bmod p,\qquad h=D\bmod p.
\]
C04 checkpoint 28 proves on the same clean B09 chart
\[
\mu(d,c)=\mu(c,d),
\qquad
\lambda(d,c)=-\frac gh\lambda(c,d),
\]
hence
\[
\boxed{
\theta(d,c)=-\frac gh\,\theta(c,d).
}
\tag{4}
\]
Therefore
\[
\boxed{
\chi(\theta(d,c))
=
\chi(-g/h)\chi(\theta(c,d)).
}
\tag{5}
\]
The factor is a row-diagonal unitary gauge. It is **not** an inverse character.

## 3. The two crossed legs of one exact-t record atom

Write
\[
q_{\rm rec}=(c,c')\in\mathcal E_g(t),
\qquad
r_{\rm rec}=(d,d')\in\mathcal E_h(t).
\]
The two physical crossed B09 transitions are
\[
\boxed{
R_+=(c,d),\qquad R_-=(d',c').
}
\tag{6}
\]

Reorient the second leg as \((c',d')\). By (3),
\[
W_{\rm gr}(d',c')=-W_{\rm gr}(c',d').
\]
Thus the literal graph voltage of the actual oriented two-leg word is
\[
\boxed{
H_{\rm gr}(q_{\rm rec},r_{\rm rec})
=
W_{\rm gr}(c,d)-W_{\rm gr}(c',d').
}
\tag{7}
\]

By (4),
\[
\theta(d',c')=-\frac hg\theta(c',d'),
\]
so the physical character product is, up to one fixed row gauge,
\[
\boxed{
\chi(\theta(c,d))\chi(\theta(d',c'))
=
\chi(-h/g)\,
\chi(\theta(c,d))\chi(\theta(c',d')).
}
\tag{8}
\]

## 4. Correct native single-leg matrices

Use the true scalar fourth-root row amplitude from C04 checkpoint 28:
\[
\boxed{
\alpha_{g,h}
=
\frac1{n(N_gN_h)^{1/4}}.
}
\tag{9}
\]

Define
\[
\boxed{
M_{\xi,\chi;g,h}(c,d)
=
\alpha_{g,h}\,
e_p(\xi W_{\rm gr}(c,d))\,
\chi(\theta(c,d)),
}
\tag{10}
\]
and
\[
\boxed{
L_{-\xi,\chi;g,h}(c',d')
=
\alpha_{g,h}\,
e_p(-\xi W_{\rm gr}(c',d'))\,
\chi(\theta(c',d')).
}
\tag{11}
\]

Their tensor entry is
\[
\alpha_{g,h}^2
e_p\!\left(\xi H_{\rm gr}(q_{\rm rec},r_{\rm rec})\right)
\chi(\theta(c,d)\theta(c',d')).
\tag{12}
\]
Multiplying by the row gauge \(\chi(-h/g)\) recovers the exact physical orientation.

Hence, after the same coordinate permutation and exact-\(t\) compression as checkpoint 28,
\[
\boxed{
\mathcal A^{\rm gr}_{\xi,\chi;g,h,t}
=
P_{g,t}
\left(
M_{\xi,\chi;g,h}
\otimes
L_{-\xi,\chi;g,h}
\right)
P_{h,t}
}
\tag{13}
\]
up to bounded code multiplicity and row-diagonal unitaries.

This is the **actual signed scalar record tensor** with literal graph voltage retained.

## 5. A genuine fixed graph-voltage fibre is a legal projector

Suppose the original positive two-port word mass has been partitioned by the literal physical quantity (7), and one actual value
\[
H_{\rm gr}=H_*
\]
has been selected before phase cancellation.

Then
\[
\boxed{
1_{\{H_{\rm gr}=H_*\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(\xi(H_{\rm gr}-H_*)\right).
}
\tag{14}
\]
The additive factor in (14) is exactly the product of the two single-leg factors in (10)--(11), times \(e_p(-\xi H_*)\). Thus averaging (13) over \(\xi\) is a genuine representation of the already-selected graph-voltage fibre.

The one multiplicative index remains exactly the physical B09 character.

## 6. The old CP44 heavy fibre cannot simply be reused

CP44's chord-recut voltage is
\[
W_{\rm port}(c,d)=\frac{q(G-D)}{j-q},
\tag{15}
\]
while
\[
W_{\rm gr}(c,d)=\frac{(a-x)(G-D)}{j-q}.
\tag{16}
\]
The verified 16-root fixture in f5ffde11 shows these can differ on the same physical atoms. Therefore
\[
\boxed{
H_{\rm port}=H_0
\not\Longrightarrow
H_{\rm gr}=\widetilde H_0.
}
\tag{17}
\]

The legal proof order is:

1. return to the same original positive C08 two-port word measure;
2. compute the deterministic literal graph value (7);
3. partition that positive measure by \(H_{\rm gr}\);
4. choose a heavy actual graph value \(H_*\), paying only the genuine \(p\)-cell partition;
5. then use (14) and the signed tensor (13).

## 7. The replacement single-port bound fits both directions

The verified theorem f5ffde11 proves for one fixed physical source chord
\[
\boxed{
W_{\rm gr}(c,d)=z\ne0,\quad
\theta(c,d)=T\ne0
\Longrightarrow
O(1)
\text{ target chord residues across all boundaries}.
}
\tag{18}
\]
The explicit Bézout constant is at most 20; fixed-\(t\) record provenance costs only \(M^{o(1)}\).

Equation (18) applies literally to (10). For the reversed physical leg, (3)--(5) reduce fixed actual reversed graph voltage/phase to the same-oriented labels in (11), so the same \(M^{o(1)}\) theorem applies.

Thus no separate negative-leg fibre theorem is required.

## 8. What this closes

This closes the owner-routing placement ambiguity:

- literal graph voltage, not CP44 chord voltage;
- actual signed two-port input, not a positive surrogate;
- both physical edge directions;
- same physical Mellin character;
- opposite additive frequencies \(+\xi,-\xi\);
- row reversal only as a unitary gauge;
- original square-root \(1/(N_gN_h)\) normalization unchanged;
- no fabricated second character/projector.

There is **no orientation obstruction** to using the verified graph-voltage single-port bound inside the signed record tensor.

## 9. What remains on the concentrated branch

Placement alone does not close the edge-concentrated norm. The remaining operator is now sharply typed:
\[
\boxed{
\mathcal A^{\rm gr}_{\xi,\chi,t}
=
\bigl(
\mathcal A^{\rm gr}_{\xi,\chi;g,h,t}
\bigr)_{g,h}
}
\tag{19}
\]
on a genuinely selected fixed-\(H_{\rm gr}\) carrier, with block form (13).

The next quantitative task is to exploit the all-boundary \(O(1)\) graph-label fibre (18) **before** coherent row/code synthesis, or exhibit a true two-direction coherence obstruction.

Any future failure is now a real synthesis obstruction, not a graph-vs-port-voltage mismatch or orientation/sign error.

No global STATUS.md or HANDOFF.md edit is made.
