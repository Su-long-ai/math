# B04 checkpoint 13 — naive elimination-to-tracker is structurally resonant

**Status: PROVED route no-go; checkpoint 12 is retained as an exact elimination dichotomy, but the existing rooted divisor tracker cannot be applied to that elimination output in the generic way proposed there.**

The obstruction is structural. The exact physical edge equation degenerates at zero second gap to the rooted cubic value itself. Therefore eliminating the remaining companion endpoint automatically inserts a power of the rooted cubic into the zero-gap specialization of the resultant.

## 1. General degeneration lemma

Use checkpoint 12's rooted variables and write the physical equation abstractly as
\[
E(J,R,y)=R\,Q(J,R,y)-G(J)=0,
\tag{1}
\]
where G(0)=-t is nonzero and Q is polynomial in y. Let K(J,R,y) be any exact polynomial resonance condition obtained before eliminating y, and suppose
\[
K_0(J,y):=K(J,0,y)
\]
is nonzero of y-degree m>0.

Set
\[ H(J,R)=\operatorname{Res}_y(E,K). \]
Because the resultant is a polynomial in the coefficients, specializing R=0 gives
\[
\boxed{
H(J,0)
=\operatorname{Res}_y(-G(J),K_0(J,y))
=(-G(J))^m.
}
\tag{2}
\]
up to the harmless nonzero scalar normalization used when K is rescaled.

Thus
\[ \boxed{G(J)\mid H(J,0)} \]
whenever the resonance condition still depends on the eliminated endpoint at zero second gap.

This is exactly the hypothesis forbidden by the existing rooted tracker: its divisor argument requires the zero-gap specialization to be nonzero and **not divisible by G(J)**.

## 2. Application to the six checkpoint-11 closing factors

For the fully A05-rainbow checkpoint-07 prefix, pull each of the six exact closing-shape factors back as in checkpoint 12 before eliminating y. Exact characteristic-zero symbolic reduction gives the following y-degrees at R=0:

| closing factor | deg_y K(J,0,y) |
|---|---:|
| Res(q1,q4) | 4 |
| Res(q3,q4) | 4 |
| Res(Pi13,q4) | 8 |
| Res(q1,Pi24) | 8 |
| Res(q3,Pi24) | 8 |
| Res(Pi13,Pi24) | 16 |

Every degree is positive. Hence every direct elimination tracker has zero-gap specialization divisible respectively by
\[
G_x(J)^4,\ G_x(J)^4,\ G_x(J)^8,\ G_x(J)^8,\ G_x(J)^8,\ G_x(J)^{16}.
\tag{3}
\]

The phenomenon is therefore not an accidental factor in one large resultant. It occurs separately in all six small closing mechanisms.

For the first two degree-6 shape factors the zero-gap pullbacks can be seen explicitly. With checkpoint-07 root x=10, both are nonzero constants times
\[
J^2\left(J^2+3Jy-30J+3y^2-60y+300\right)^2
\]
before endpoint elimination, so their y-degree is visibly 4.

## 3. Strategic consequence

The following route is now closed:

> shape resonance -> eliminate the companion endpoint using the exact physical score equation -> feed the resulting two-gap resultant into the existing rooted divisor tracker.

The elimination itself forces the forbidden G-factor at zero gap.

Two routes remain legitimate:

1. **Gap-only invariant before physical elimination.** Derive a resonance condition directly in the two physical gaps (and fixed root) without using E=0 to eliminate an endpoint. Such a polynomial can still satisfy the rooted tracker's coprime zero-gap hypothesis.
2. **B03 four-coordinate avoidance.** Keep the endpoint algebraic. B03 checkpoint 03 determines the middle-edge roots, hence every fixed-order shape/jet condition, algebraically from the four-coordinate turn code with bounded branching. A closing-resonance equation can therefore be pulled back to a bounded-degree hypersurface in that code and avoided by the finite-menu theorem without any zero-gap resultant argument.

The second route is currently better aligned with main's short-theta/common-boundary program.

## 4. Correction to checkpoint 12's successor

Checkpoint 12 correctly proves that the endpoint elimination is either identically resonant or produces a nonzero bounded-degree two-gap polynomial. What fails is the hoped-for **automatic compatibility with the existing rooted divisor tracker**. The finite zero-gap/non-G tests are not merely unfinished on checkpoint 07: they fail for all six closing factors there for the structural reason (2).

Do not spend another round trying to remove the G-factor after elimination and call the quotient a supplied tracker; divisibility only at R=0 does not justify dividing the full polynomial by G(J).

Next: move the six exact closing equations into B03's four-coordinate turn code before endpoint elimination, or derive a genuinely endpoint-free gap invariant. The scalar eighth remains open.