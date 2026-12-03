# Adversarial verifier — exact degree-\((1,2,3)\) witness moments are still not a long-necklace terminal

**Status:** exactification is legal when the cycle entropy pays the \(q^2\) residue cost, but even full exact first/second/cubic witness moments plus standard moment-curve restriction remain above the target. The holes/books/translated-roster geometry is still essential.

Assume a private exact-\(2k\) necklace, \(k\ge3\), has actual complementary
witness roots
\[
(u_0,v_0),\ldots,(u_{2k-1},v_{2k-1})\in A^2
\]
and that the post-extraction modulus is large enough to turn the two modular
relations into exact integer equalities.

Together with the already exact cubic closure, the witness stream satisfies
\[
\sum_{j=0}^{2k-1}(-1)^j(u_j^r-v_j^r)=0
\qquad(r=1,2,3),
\tag{1}
\]
after the fixed depressed cubic linear term is removed using the \(r=1\)
identity.

## 1. Equation (1) is exactly a cubic Vinogradov moment system

Move all positive-sign variables to the left and all negative-sign variables
to the right.

For each degree \(r=1,2,3\),
\[
\sum_{\substack{j\ {\rm even}}}u_j^r
+
\sum_{\substack{j\ {\rm odd}}}v_j^r
=
\sum_{\substack{j\ {\rm even}}}v_j^r
+
\sum_{\substack{j\ {\rm odd}}}u_j^r.
\tag{2}
\]

Each side has exactly \(2k\) actual roots.

Therefore the number of possible exact witness streams is the cubic
moment-curve energy
\[
J_{2k,3}(A)
=
\int_{\mathbb T^3}
\left|
\sum_{a\in A}
e(\alpha_1a+\alpha_2a^2+\alpha_3a^3)
\right|^{4k}
d\alpha.
\tag{3}
\]

## 2. Standard restriction gives \(M^{o(1)}n^{4k-6}\)

The same weighted cubic moment-curve restriction already used in the
repository gives the critical twelfth-moment bound
\[
\int_{\mathbb T^3}|F(\alpha)|^{12}\,d\alpha
\ll
M^{o(1)}n^6.
\tag{4}
\]

Since
\[
|F(\alpha)|\le n,
\]
for every fixed \(k\ge3\),
\[
\boxed{
J_{2k,3}(A)
\ll
M^{o(1)}n^{4k-6}.
}
\tag{5}
\]

For \(k=3\), this is the critical \(n^6\) bound; for larger \(k\), it is the
critical-moment estimate followed by trivial \(L^\infty\) interpolation.

This already incorporates all three exact witness moments. There is no
further generic moment-curve saving available from (1) alone.

## 3. Two anchor seeds reconstruct the whole anchor score rosters

Write the genuine necklace edge records as
\[
e_{2i}=(a_i,b_i,v_{2i},u_{2i}),
\qquad
e_{2i+1}=(a_{i+1},b_i,v_{2i+1},u_{2i+1}),
\]
all on the same exact scalar level \(t\).

Put
\[
R_j=P(v_j)-P(u_j).
\]
The level equation gives
\[
P(a_i)-P(b_i)=t+R_{2i},
\]
\[
P(a_{i+1})-P(b_i)=t+R_{2i+1}.
\]

Subtracting cancels \(t\):
\[
\boxed{
P(a_{i+1})-P(a_i)
=
R_{2i+1}-R_{2i}.
}
\tag{6}
\]

Likewise,
\[
\boxed{
P(b_{i+1})-P(b_i)
=
R_{2i+1}-R_{2i+2}.
}
\tag{7}
\]

Hence the exact witness stream fixes all score increments on both anchor
rosters.

After choosing one actual root
\[
a_0\in A
\]
and one actual root
\[
b_0\in A,
\]
equations (6)--(7) determine every anchor score.

A fixed cubic score has \(O_P(1)\) integer preimages, so for fixed \(k\) the
whole pair of root rosters has only \(O_{P,k}(1)\) lifts.

Finally
\[
t
=
P(a_0)-P(b_0)-R_0
\tag{8}
\]
is determined as well.

Therefore
\[
\boxed{
\text{exact witness stream}
+
(a_0,b_0)
\Longrightarrow
O_{P,k}(1)\text{ decorated physical necklaces}.
}
\tag{9}
\]

## 4. The resulting bound is still above target

Combining (5) and (9),
\[
\boxed{
\mathcal N_{k}^{\rm exact\ moments}
\ll
M^{o(1)}n^{4k-4}.
}
\tag{10}
\]

The required normalized code budget is
\[
n^3(U/n)^{2k-2}.
\tag{11}
\]

Write
\[
d=U/n.
\]
For (10) to imply (11) one would need
\[
n^{4k-4}
\le
n^3d^{2k-2},
\]
or
\[
\boxed{
d
\ge
n^{(4k-7)/(2k-2)}.
}
\tag{12}
\]

For every \(k\ge3\),
\[
\frac{4k-7}{2k-2}>1.
\]

In the natural hard range
\[
U\lesssim n^2,
\qquad
d\lesssim n,
\]
condition (12) is impossible.

At the top scale \(U\asymp n^2\), the exact-moment upper is
\[
n^{4k-4}
\]
against target
\[
n^{2k+1}.
\]
The gap is
\[
\boxed{n^{2k-5}.}
\tag{13}
\]

Already at the first long case \(k=3\), exact moments remain one full power
of \(n\) above target.

## 5. What the large-word theorem is still good for

This is not a no-go for the post-extraction large-modulus idea.

Exactifying (1) can be useful **after** another physical reduction has already
removed the missing \(n^{2k-5}\) degrees of freedom.

What fails is the shortcut
\[
\boxed{
\text{large }q
\to
\text{exact three moments}
\to
\text{generic VMVT}
\to
\text{target}.
}
\]

The remaining savings must come from information excluded from (3):

- full-support missing corners;
- two translated anchor rosters;
- two-shore high rooted-book products;
- the exact hole-derivative word;
- endpoint-private witness placement;
- a variable-horizontal cubic-wheel theorem.

## 6. Verifier verdict

**SURVIVES**

- post-extraction arbitrary large finite-group word selection;
- exactification of degree-one/two moments when \(q\) exceeds their integer
  widths and the \(q^2\) entropy cost is paid;
- exact cubic witness closure;
- standard cubic moment-curve restriction.

**FALSE TERMINAL**

- exact moments plus generic VMVT alone close the long private necklace.

**LIVE COMPOSITION**

Use exact moments only after the broad hole-derivative / high-book physical
carrier has been reduced, or prove a moment theorem that explicitly uses
those missing-corner and translated-roster restrictions.

No scalar-eighth closure is claimed.
