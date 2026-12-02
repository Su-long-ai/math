# Pure actual-score half-arc fields are disjoint even at a common Kummer point

This strengthens the [sharp normal-closure intersection](support-pure-score-endpoint-primitivity.md)
on exactly its genuine q-clean native cycle pack. No new
deletion is used. In particular it is independent of the
remaining [positive-genus Kummer carrier](support-pure-kummer-positive-genus-carrier.md)
for the purpose of **degree of the actual nonnormal fields**.

Work over \(k=\overline{\mathbb F_q}\), at the actual
switched \(q\), in the same absolute score \(S\).
An eligible marked pair has full physical half-arc
fields \(K_e,K_f\) with endpoint generators, of degrees
\(d_e,d_f\) over \(k(S)\), and geometric normal closures
\(N_e,N_f\). The paid branch masks in the previous note
ensure that a common finite first score branch can only
be the Kummer point \(S_K=-t/(\alpha-1)\) on both sides,
and no delayed branch can hit an opposite full palette.
If the two Kummer points differ the normal closures
are disjoint, done. If they coincide, the previous
theorem gives the only common normal field
\[
     N_e\cap N_f=C:=k(S)(\sqrt[3]{S-S_K}).
\]

## 1. The nonnormal field does not contain that cubic

The first quadratic \(r\mapsto S\) is *unramified*
at the common \(S_K\): otherwise one of its own
quadratic branches would hit the opposite Kummer
point, already removed. It has two simple points
there. One is \(r=0\), the cubic Kummer pole;
the other is \(r'\ne0\). At the latter the first
cubic \(W^3=t/(rQ(r))\) is unramified. Indeed if
\(r'\) is finite then \(Q(r')\ne0\) since its roots
map to \(S=\infty\); if \(r'=\infty\) the right
side has a zero of order three. All later physical
maps are unramified over these first unramified
places, since \(S_K\) is not in either delayed score
palette. Thus the full half-arc field on each side
has a place above \(S_K\) with ramification index one.

But the cubic \(C/k(S)\) is totally ramified there.
If \(C\) were in the half-arc, ramification index
multiplicativity in its tower would make every
place over \(S_K\) have index divisible by three.
Consequently \(K_e\cap C=K_f\cap C=k(S)\).
In particular
\[
      K_f\cap N_e\ \subseteq\ N_f\cap N_e=C
\]
is trivial. Since \(N_e/k(S)\) is Galois, it is
linearly disjoint from \(K_f\), hence so are \(K_e,K_f\).
This conclusion includes the real distinct-exact-slope
Kummer fixture \(q=269\); there is no claim their
normal closures are disjoint in that example.

The geometric product of the **actual half-arc**
fields over the original score always has full
degree \(d_e d_f\). Thus the endpoint cut from
the previous note needs no factor-three relaxation:
any nonzero additional polynomial \(J(S,W,V)\)
with degree in \(W\) below \(d_e\) and in \(V\) below
\(d_f\) cannot hold identically on this product.
The proof uses the actual terminal variables,
by endpoint primitivity at this same q.
The resultant finite-fibre bound follows by Bézout
on the literal transition equations. It does not
supply such a polynomial for unrestricted pairs.

## 2. A genuine pairwise-good bank is jointly independent

The same argument works for any collection of
half-arcs at the **same actual q, t** such that
every distinct pair satisfies the inherited
finite-branch masks. Their own quadratic branch
sets and delayed palettes have no inter-arc
intersection except that some own Kummer points
can coincide. Let \(N_{\rm prev}\) be the compositum
of the preceding normal closures. It is unramified
outside the union of their branch supports.
The intersection \(N_i\cap N_{\rm prev}\) is tame
Galois and can branch only at infinity and at the
own \(S_{K,i}\) when repeated. The same
Riemann--Hurwitz argument and first inertia orders
give either the base or that canonical cyclic cubic.
If the point repeats, index one on the other
quadratic sheet again keeps the cubic out of \(K_i\).
Thus \(K_i\) is linearly disjoint from \(N_{\rm prev}\).
Induction shows the product of any such actual
nonnormal fields has degree \(\prod_i d_i\).
The conclusion is geometric, not a statement
about the constant extensions in the arithmetic
normal closures over \(\mathbb F_q\).

The own quadratic tests also give an explicit
score-count if a bank is supplied **without**
having already picked its score. For \(J\) fixed
profiles at that q whose two-root quadratic
polynomials \(\Delta_i(S)\) are simple and pairwise
coprime over \(k\), the number of \(\mathbb F_q\)
scores at which all their first cover fibres can
have a rational point is at most
\[
                    q\,2^{-J}+O(J\sqrt q+J).
\]
Indeed omit the at most \(2J\) discriminant zeros.
At the other values use
\(2^{-J}\prod_i(1+\chi(\Delta_i(S)))\).
Every nonempty product is a nonsquare of degree
\(2|I|\), so the complete Weil estimates, after
averaging over all subsets \(I\), give \(O(J\sqrt q)\).
This allows even a logarithmic-size bank and
does not require treating branch-zero fibres as
empty. If the bank is chosen inside its one actual
common q-colour, the estimate cannot be charged to
the original trace without a separate code/menu
or incidence theorem. The true sparse-root
occupancy and the unrestricted weighted sum
remain open.

[Exact other-sheet regression at the two original marks](../experiments/check_support_pure_kummer_other_sheet.js).
