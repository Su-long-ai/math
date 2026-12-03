# C02 checkpoint — subpower fixed-port provenance does not algebraically lift a source-chord carrier

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED projection/provenance no-go. Scalar eighth remains OPEN.

The branch-line analysis has reduced every high-dimensional one-port critical-cylinder obstruction, for each fixed rational cubic, to a proper bounded-degree characteristic-zero locus of source chords
\[
\mathcal E_{\rm line}(\kappa)
\subset
\mathbf A^2_{x,y}.
\]

A tempting next step is:

> fixed exact level plus fixed source chord has only \(M^{o(1)}\) physical full-record completions, so a source-chord curve should lift to a bounded-degree exact full-record curve and be paid by the cross-prime rich-carrier theorem.

This implication is false.

The existing fixed-port provenance theorem is an **integer-point fibre bound**. It is not an algebraically finite projection.

For one center record
\[
r=(x,x_2;y,y_2)
\]
at exact nonzero level \(h\),
\[
P(x)+P(x_2)-P(y)-P(y_2)=h.
\tag{1}
\]

If the selected source port satisfies one algebraic equation
\[
E(x,y)=0,
\tag{2}
\]
then the lifted full-record carrier is
\[
\boxed{
\mathcal S_{E,h}
=
\left\{
(x,x_2,y,y_2):
E(x,y)=0,\ 
P(x)+P(x_2)-P(y)-P(y_2)=h
\right\}.
}
\tag{3}
\]

Generically
\[
\boxed{
\dim \mathcal S_{E,h}=2,
}
\tag{4}
\]
not \(1\).

Indeed the projection
\[
\pi:\mathcal S_{E,h}\to \mathcal E_{\rm line},
\qquad
(x,x_2,y,y_2)\mapsto(x,y)
\tag{5}
\]
has algebraic fibre
\[
\boxed{
P(x_2)-P(y_2)
=
h-P(x)+P(y),
}
\tag{6}
\]
which is a plane cubic-difference curve and hence one-dimensional over the algebraic closure for generic \((x,y)\).

The physical theorem
\[
\#\{(x_2,y_2)\in[1,M]^2:
P(x_2)-P(y_2)=L\}
\le M^{o(1)}
\tag{7}
\]
for fixed nonzero integer \(L\) is a divisor-bound statement about **integer points on the algebraic fibre (6)**. It does not make (6) zero-dimensional.

Therefore:
\[
\boxed{
\text{subpower physical provenance}
\not\Rightarrow
\text{bounded-degree algebraic finite provenance}.
}
\tag{8}
\]

Consequently the proper exceptional source-chord curve from
c02-branch-line-proper-every-cubic.md cannot be inserted directly into
notes/support-cross-prime-rich-carrier-incidence.md, whose input is a
geometrically integral **full four-root exact curve**.

---

## 1. Exact dimension count

Let
\[
C=\{E(x,y)=0\}\subset\mathbf A^2
\]
be an irreducible source-chord curve, with \(E\) nonconstant.

The ambient full-record space is \(\mathbf A^4\) with coordinates
\[
(x,x_2,y,y_2).
\]

The lifted set (3) is cut out by two equations:
\[
E(x,y)=0,
\]
\[
P(x_2)-P(y_2)
=
h-P(x)+P(y).
\]

For generic \((x,y)\in C\), the right side
\[
L(x,y)=h-P(x)+P(y)
\]
is a scalar.

For a cubic \(P\), the polynomial
\[
P(X)-P(Y)-L
\]
is nonconstant in both \(X,Y\). Its zero set in \(\mathbf A^2_{X,Y}\) is a plane curve.

Hence the generic fibre of \(\pi\) has dimension one.

By the fibre-dimension theorem,
\[
\dim\mathcal S_{E,h}
=
\dim C+1
=
2.
\]

Even if the cubic-difference fibre is reducible on some special \(L\), every nonempty component is still one-dimensional.

---

## 2. Why the physical fibre is nevertheless subpower

For an actual integer source chord \((x,y)\), define
\[
L=h-P(x)+P(y).
\]

On the retained four-distinct monotone tail, \(L\ne0\).

Factor
\[
P(X)-P(Y)
=
(X-Y)Q_P(X,Y),
\]
with \(Q_P\) quadratic.

Thus every integer solution has
\[
X-Y\mid L.
\]

There are only
\[
|L|^{o(1)}=M^{o(1)}
\]
possible integer differences, and after fixing one difference the cubic-difference equation becomes quadratic in one remaining variable.

This proves the physical \(M^{o(1)}\) fibre.

But the divisibility condition
\[
X-Y\mid L
\]
has no fixed algebraic equation over \(\overline{\mathbf Q}\). It is an arithmetic condition on integer points.

So the integer-point thinness is exactly the phenomenon that prevents replacing the surface by an algebraic curve.

---

## 3. The only legal ways to recover a full-record curve

To turn the source-chord exceptional locus into a payable full-record exact curve, one needs **one additional independent algebraic condition** on the completion variables.

Examples that would suffice are:

1. a fixed exact upper pair score
   \[
   P(x)+P(x_2)=S_0;
   \]
2. a fixed genuine second-port label value or relative label;
3. a second independent characteristic-zero resultant relation involving \(x_2,y_2\);
4. a fixed algebraic divisor/gap code, provided it is imposed as an actual polynomial equation and not merely an integer divisibility class.

With one such independent condition, the two-dimensional surface (3) can drop to curve scale.

Without it, the cross-prime curve theorem is not applicable.

---

## 4. Relation to the two-center complete cross-label branch

This no-go explains why the two-center Branch III from
c02-two-center-cross-label-double-dichotomy.md is valuable.

There the same two actual full records carry:

- fixed exact translation \(V\);
- fixed primary cross-center label;
- fixed companion cross-center label.

Those are genuine extra algebraic equations on the full-record variables. The resulting relative map is \(6\to5\) and is generically curve-scale.

So:
\[
\boxed{
\text{source-chord exceptional locus alone: surface-scale;}
}
\]
\[
\boxed{
\text{source-chord locus + complete two-port/full-record data: curve-scale.}
}
\]

The complete cross-label branch can be paid by the terminal-curve ledger after rank-drop classification; the bare source-chord exceptional branch cannot.

---

## 5. Consequence for current routing

The concentrated one-port branch is now separated into two cases.

### A. Additional full-record algebraic datum is present

Use it to cut the lifted surface (3) to a bounded-degree curve, then apply the existing terminal-curve / cross-prime payment once occupancy is above square-root scale.

### B. Only the source-chord exceptional equation is known

Do **not** claim carrier payment.

The live object is a two-dimensional exact full-record surface with arithmetically thin integer fibres.

The next theorem must exploit either:

- the second physical port;
- the second heavy center / exact parallelogram synchronization;
- or a new integer-point incidence theorem for a family of cubic-difference fibres over the exceptional source curve.

This is the exact projection/provenance gap.

No global status or handoff file is edited.
